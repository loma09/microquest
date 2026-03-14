import { useState, useEffect } from 'react';
import { supabase } from './lib/supabase';
import { useGameState } from './hooks/useGameState';
import Header from './components/Header';
import QuestList from './components/QuestList';
import ChallengeEditor from './components/ChallengeEditor';
import BadgesPage from './components/BadgesPage';
import { XPPopup, BadgeNotification } from './components/Notifications';
import AuthPage from './components/AuthPage';

export default function App() {
  const [activeTab, setActiveTab] = useState('quests');
  const [activeChallenge, setActiveChallenge] = useState(null);
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const { state, level, complete, newBadges, xpPopup } = useGameState();

  useEffect(() => {
    // Cek session yang sudah ada
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setAuthLoading(false);
    });

    // Listen perubahan auth state
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  if (authLoading) {
    return (
      <div style={{ minHeight: '100vh', background: '#0a0914', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: 32, height: 32, border: '3px solid #2d2b50', borderTopColor: '#6c63ff', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
      </div>
    );
  }

  if (!user) {
    return <AuthPage onLogin={setUser} />;
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0a0914', position: 'relative' }}>
      <div className="blob" style={{ width: 600, height: 600, background: '#6c63ff', top: -200, left: -200 }} />
      <div className="blob" style={{ width: 400, height: 400, background: '#e040fb', bottom: -100, right: -50, animationDelay: '4s' }} />
      <div className="blob" style={{ width: 300, height: 300, background: '#4d96ff', top: '50%', left: '40%', animationDelay: '8s' }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        <Header state={state} level={level} activeTab={activeTab} onTabChange={setActiveTab} user={user} onLogout={handleLogout} />

        {activeTab === 'quests' && (
          <QuestList completed={state.completed} onSelect={setActiveChallenge} />
        )}
        {activeTab === 'badges' && (
          <BadgesPage unlockedBadges={state.badges} />
        )}
      </div>

      {activeChallenge && (
        <ChallengeEditor
          challenge={activeChallenge}
          completed={state.completed.includes(activeChallenge.id)}
          onClose={() => setActiveChallenge(null)}
          onComplete={complete}
        />
      )}

      <XPPopup xp={xpPopup} />
      <BadgeNotification badges={newBadges} />
    </div>
  );
}