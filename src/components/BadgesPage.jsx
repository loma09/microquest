import { BADGES } from '../data/challenges';
import { Lock } from 'lucide-react';

export default function BadgesPage({ unlockedBadges }) {
  return (
    <div style={{ maxWidth: 960, margin: '0 auto', padding: '28px 24px' }}>
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <div style={{ fontSize: 40, marginBottom: 10 }}>🏅</div>
        <h2 style={{ fontSize: 22, fontWeight: 800, color: 'white', marginBottom: 4 }}>Your Badges</h2>
        <p style={{ fontSize: 13, color: '#6b7280' }}>{unlockedBadges.length} / {BADGES.length} unlocked</p>
        <div style={{ maxWidth: 300, margin: '12px auto 0', height: 6, background: 'rgba(255,255,255,0.07)', borderRadius: 3, overflow: 'hidden' }}>
          <div style={{ width: `${(unlockedBadges.length / BADGES.length) * 100}%`, height: '100%', background: 'linear-gradient(90deg, #6c63ff, #e040fb)', borderRadius: 3, transition: 'width 1s ease' }} />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 14 }}>
        {BADGES.map(badge => {
          const unlocked = unlockedBadges.includes(badge.id);
          return (
            <div key={badge.id}
              style={{ background: unlocked ? 'rgba(108,99,255,0.08)' : '#13112a', border: unlocked ? '1px solid rgba(108,99,255,0.25)' : '1px solid #2d2b50', borderRadius: 16, padding: 20, textAlign: 'center', opacity: unlocked ? 1 : 0.45, transition: 'all 0.2s' }}>
              <div style={{ fontSize: 36, marginBottom: 10 }}>
                {unlocked ? badge.icon : <Lock size={28} color="#4b5563" style={{ display: 'inline-block' }} />}
              </div>
              <div style={{ fontSize: 14, fontWeight: 800, color: 'white', marginBottom: 4 }}>{badge.name}</div>
              <div style={{ fontSize: 12, color: '#6b7280', lineHeight: 1.4 }}>{badge.desc}</div>
              {unlocked && <div style={{ marginTop: 8, fontSize: 11, color: '#6c63ff', fontWeight: 700 }}>✓ Unlocked</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
