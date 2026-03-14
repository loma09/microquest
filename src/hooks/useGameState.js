import { useState, useEffect, useCallback } from 'react';
import { BADGES, getLevel, CHALLENGES } from '../data/challenges';

const KEY = 'microquest_v2';

const defaultState = {
  xp: 0,
  streak: 0,
  lastDate: null,
  completed: [], // challenge ids
  badges: [],
};

export function useGameState() {
  const [state, setState] = useState(() => {
    try {
      const s = localStorage.getItem(KEY);
      return s ? { ...defaultState, ...JSON.parse(s) } : defaultState;
    } catch { return defaultState; }
  });

  const [newBadges, setNewBadges] = useState([]);
  const [xpPopup, setXpPopup] = useState(null);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(state));
  }, [state]);

  // streak reset check on mount
  useEffect(() => {
    if (!state.lastDate) return;
    const last = new Date(state.lastDate);
    const now = new Date();
    const diffDays = Math.floor((now - last) / 86400000);
    if (diffDays > 1) setState(s => ({ ...s, streak: 0 }));
  }, []);

  const getStats = useCallback((s) => {
    const ids = s.completed;
    const getChallenges = (ids) => CHALLENGES.filter(c => ids.includes(c.id));
    const done = getChallenges(ids);
    return {
      completed: ids.length,
      streak: s.streak,
      xp: s.xp,
      noviceDone: done.filter(c => c.difficulty === 'novice').length,
      cssDone: done.filter(c => c.category.includes('CSS')).length,
      jsDone: done.filter(c => c.category.includes('JS')).length,
      hardDone: done.filter(c => c.difficulty === 'hard').length,
      expertDone: done.filter(c => c.difficulty === 'expert').length,
    };
  }, []);

  const complete = useCallback((challenge) => {
    setState(prev => {
      if (prev.completed.includes(challenge.id)) return prev;

      const todayStr = new Date().toDateString();
      const lastStr = prev.lastDate ? new Date(prev.lastDate).toDateString() : null;
      const yestStr = new Date(Date.now() - 86400000).toDateString();

      let newStreak = prev.streak;
      if (lastStr === yestStr) newStreak += 1;
      else if (lastStr !== todayStr) newStreak = 1;

      const newState = {
        ...prev,
        xp: prev.xp + challenge.xp,
        streak: newStreak,
        lastDate: new Date().toISOString(),
        completed: [...prev.completed, challenge.id],
      };

      // check badges
      const stats = getStats(newState);
      const earned = BADGES.filter(b => !newState.badges.includes(b.id) && b.condition(stats));
      if (earned.length) {
        newState.badges = [...prev.badges, ...earned.map(b => b.id)];
        setTimeout(() => { setNewBadges(earned); setTimeout(() => setNewBadges([]), 3500); }, 600);
      }

      setXpPopup(`+${challenge.xp} XP`);
      setTimeout(() => setXpPopup(null), 2000);

      return newState;
    });
  }, [getStats]);

  const level = getLevel(state.xp);
  const nextLevel = getLevel(state.xp + 1);

  return { state, level, complete, newBadges, xpPopup };
}
