import { useState } from 'react';
import { CheckCircle2, Code2, Star } from 'lucide-react';
import { CHALLENGES, DIFFICULTY_ORDER, DIFFICULTY_COLORS } from '../data/challenges';

export default function QuestList({ completed, onSelect }) {
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all'
    ? CHALLENGES
    : CHALLENGES.filter(c => c.difficulty === filter);

  return (
    <div style={{ maxWidth: 960, margin: '0 auto', padding: '28px 24px' }}>
      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap', alignItems: 'center' }}>
        <span style={{ fontSize: 13, color: '#6b7280', fontWeight: 700, marginRight: 4 }}>Filter:</span>
        {['all', ...DIFFICULTY_ORDER].map(d => {
          const dc = d === 'all' ? null : DIFFICULTY_COLORS[d];
          const isActive = filter === d;
          return (
            <button key={d} onClick={() => setFilter(d)}
              style={{
                padding: '6px 16px', borderRadius: 20, fontSize: 12, fontWeight: 700, cursor: 'pointer',
                border: isActive ? `1px solid ${dc?.border ?? 'rgba(255,255,255,0.3)'}` : '1px solid rgba(255,255,255,0.08)',
                background: isActive ? (dc?.bg ?? 'rgba(255,255,255,0.08)') : 'transparent',
                color: isActive ? (dc?.text ?? 'white') : '#6b7280',
                textTransform: 'capitalize',
              }}>
              {d === 'all' ? 'All' : DIFFICULTY_COLORS[d].label}
            </button>
          );
        })}
        <span style={{ marginLeft: 'auto', fontSize: 13, color: '#6b7280' }}>
          <span style={{ color: 'white', fontWeight: 700 }}>{completed.length}</span> / {CHALLENGES.length} done
        </span>
      </div>

      {/* Challenge grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 14 }}>
        {filtered.map(c => {
          const dc = DIFFICULTY_COLORS[c.difficulty];
          const isDone = completed.includes(c.id);
          return (
            <button key={c.id} onClick={() => onSelect(c)}
              className="challenge-card"
              style={{
                background: isDone ? 'rgba(107,203,119,0.06)' : '#13112a',
                border: isDone ? '1px solid rgba(107,203,119,0.25)' : '1px solid #2d2b50',
                borderRadius: 16, padding: 20, textAlign: 'left', cursor: 'pointer',
                position: 'relative', overflow: 'hidden',
              }}>

              {isDone && (
                <div style={{ position: 'absolute', top: 12, right: 12 }}>
                  <CheckCircle2 size={18} color="#4ade80" />
                </div>
              )}

              {/* Top row */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <span style={{ fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 20, background: dc.bg, border: `1px solid ${dc.border}`, color: dc.text, textTransform: 'capitalize' }}>
                  {dc.label}
                </span>
                <span style={{ fontSize: 11, color: '#6b7280', fontWeight: 600, padding: '3px 10px', borderRadius: 20, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                  {c.category}
                </span>
              </div>

              <h3 style={{ fontSize: 15, fontWeight: 800, color: 'white', marginBottom: 6 }}>{c.title}</h3>
              <p style={{ fontSize: 13, color: '#9ca3af', lineHeight: 1.5, marginBottom: 14, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {c.description}
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <Star size={13} color="#ffd93d" fill="#ffd93d" />
                <span style={{ fontSize: 13, fontWeight: 700, color: '#ffd93d' }}>{c.xp} XP</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
