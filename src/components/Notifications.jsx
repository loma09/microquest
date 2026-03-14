export function XPPopup({ xp }) {
  if (!xp) return null;
  return (
    <div style={{ position: 'fixed', top: 80, right: 24, zIndex: 200, pointerEvents: 'none' }}>
      <div className="xp-float" style={{ padding: '10px 22px', borderRadius: 30, fontFamily: "'Fredoka One', cursive", fontSize: 22, background: 'linear-gradient(135deg, #ffd93d, #ff6b6b)', color: 'white', boxShadow: '0 6px 24px rgba(255,217,61,0.45)' }}>
        {xp}
      </div>
    </div>
  );
}

export function BadgeNotification({ badges }) {
  if (!badges.length) return null;
  return (
    <div style={{ position: 'fixed', bottom: 32, left: '50%', transform: 'translateX(-50%)', zIndex: 200, display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center' }}>
      {badges.map(b => (
        <div key={b.id} className="badge-pop" style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 24px', borderRadius: 18, background: 'linear-gradient(135deg, rgba(108,99,255,0.92), rgba(224,64,251,0.92))', backdropFilter: 'blur(12px)', boxShadow: '0 8px 32px rgba(108,99,255,0.5)', border: '1px solid rgba(255,255,255,0.15)' }}>
          <span style={{ fontSize: 32 }}>{b.icon}</span>
          <div>
            <div style={{ fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', letterSpacing: '1.5px' }}>Badge Unlocked!</div>
            <div style={{ fontSize: 17, fontWeight: 800, color: 'white' }}>{b.name}</div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)' }}>{b.desc}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
