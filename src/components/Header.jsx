import { useState, useRef, useEffect } from 'react';
import { Flame, Star, Trophy, Zap, LogOut, User } from 'lucide-react';
import { LEVELS } from '../data/challenges';

export default function Header({ state, level, activeTab, onTabChange, user, onLogout }) {
  const [showProfile, setShowProfile] = useState(false);
  const profileRef = useRef(null);
  const nextLevel = LEVELS.find(l => l.level === level.level + 1);
  const xpInLevel = state.xp - level.minXP;
  const xpRange = (nextLevel?.minXP ?? level.minXP + 200) - level.minXP;
  const progress = Math.min((xpInLevel / xpRange) * 100, 100);

  const username = user?.user_metadata?.username || user?.email?.split('@')[0] || 'User';
  const avatarLetter = username[0].toUpperCase();

  // Tutup dropdown kalau klik di luar
  useEffect(() => {
    const handler = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setShowProfile(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const tabs = [
    { id: 'quests', label: 'Quests' },
    { id: 'badges', label: 'Badges' },
  ];

  return (
    <header style={{ background: 'rgba(19,17,42,0.95)', backdropFilter: 'blur(12px)', borderBottom: '1px solid #2d2b50', position: 'sticky', top: 0, zIndex: 50 }}>
      <div style={{ maxWidth: 960, margin: '0 auto', padding: '12px 24px' }}>
        {/* Row 1: Logo + Stats + Profile */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 34, height: 34, borderRadius: 10, background: 'linear-gradient(135deg, #6c63ff, #e040fb)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Zap size={17} color="white" fill="white" />
            </div>
            <span style={{ fontFamily: "'Fredoka One', cursive", fontSize: 20, color: 'white' }}>MicroQuest</span>
          </div>

          {/* Stats + Profile */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Chip icon={<Flame size={14} color="#ff6b6b" fill="#ff6b6b" className="flame" />} value={state.streak} color="#ff6b6b" />
            <Chip icon={<Star size={14} color="#ffd93d" fill="#ffd93d" />} value={`${state.xp} XP`} color="#ffd93d" />
            <Chip icon={<Trophy size={14} color={level.color} />} value={level.name} color={level.color} />

            {/* Avatar + Dropdown */}
            <div ref={profileRef} style={{ position: 'relative' }}>
              <button
                onClick={() => setShowProfile(v => !v)}
                style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg, #6c63ff, #e040fb)', border: '2px solid rgba(108,99,255,0.4)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800, fontSize: 14 }}>
                {avatarLetter}
              </button>

              {showProfile && (
                <div style={{ position: 'absolute', right: 0, top: 44, background: '#13112a', border: '1px solid #2d2b50', borderRadius: 14, padding: 8, minWidth: 200, zIndex: 100, boxShadow: '0 8px 32px rgba(0,0,0,0.4)' }}>
                  {/* User info */}
                  <div style={{ padding: '10px 14px', borderBottom: '1px solid #2d2b50', marginBottom: 6 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg, #6c63ff, #e040fb)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800, fontSize: 14, flexShrink: 0 }}>
                        {avatarLetter}
                      </div>
                      <div>
                        <div style={{ color: 'white', fontWeight: 700, fontSize: 14 }}>{username}</div>
                        <div style={{ color: '#6b7280', fontSize: 12, maxWidth: 140, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user?.email}</div>
                      </div>
                    </div>
                  </div>

                  {/* Logout */}
                  <button
                    onClick={() => { setShowProfile(false); onLogout(); }}
                    style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 10, padding: '9px 14px', borderRadius: 8, background: 'none', border: 'none', color: '#ff6b6b', fontSize: 13, fontWeight: 600, cursor: 'pointer', transition: 'background 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,107,107,0.1)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'none'}>
                    <LogOut size={14} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Row 2: XP bar */}
        <div style={{ marginBottom: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#6b7280', marginBottom: 4 }}>
            <span>Level {level.level} · {level.name}</span>
            <span>{xpInLevel} / {xpRange} XP{nextLevel ? ` → ${nextLevel.name}` : ' · MAX'}</span>
          </div>
          <div style={{ height: 6, background: 'rgba(255,255,255,0.07)', borderRadius: 3, overflow: 'hidden' }}>
            <div style={{ width: `${progress}%`, height: '100%', background: `linear-gradient(90deg, ${level.color}, ${level.color}88)`, borderRadius: 3, transition: 'width 1s cubic-bezier(0.34,1.56,0.64,1)', boxShadow: `0 0 8px ${level.color}55` }} />
          </div>
        </div>

        {/* Row 3: Tabs */}
        <div style={{ display: 'flex', gap: 4 }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => onTabChange(t.id)}
              style={{
                padding: '7px 18px', borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: 'pointer', border: 'none',
                background: activeTab === t.id ? 'rgba(108,99,255,0.2)' : 'transparent',
                color: activeTab === t.id ? 'white' : '#9ca3af',
                outline: activeTab === t.id ? '1px solid rgba(108,99,255,0.4)' : 'none',
              }}>
              {t.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}

function Chip({ icon, value, color }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '5px 11px', borderRadius: 20, background: `${color}18`, border: `1px solid ${color}44` }}>
      {icon}
      <span style={{ fontSize: 13, fontWeight: 700, color: 'white' }}>{value}</span>
    </div>
  );
}