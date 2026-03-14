import { useState, useRef, useEffect } from 'react';
import { X, Lightbulb, Sparkles, CheckCircle2, BookOpen, Loader2 } from 'lucide-react';
import { DIFFICULTY_COLORS } from '../data/challenges';

const SUPABASE_URL = 'https://cgsvftoyphefhvvzgslx.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNnc3ZmdG95cGhlZmh2dnpnc2x4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM0MDczNzIsImV4cCI6MjA4ODk4MzM3Mn0.YNKai2SjO7xqABOK00or6SqB9Q_JRul4P1eZX_5SpiM';

const SCORE_CATEGORIES = [
  { key: 'layout',     label: 'Layout & Structure', color: '#4d96ff', weight: 30 },
  { key: 'colors',     label: 'Colors & Gradients',  color: '#e040fb', weight: 25 },
  { key: 'typography', label: 'Typography',           color: '#ffd93d', weight: 20 },
  { key: 'details',    label: 'Details & Polish',     color: '#6bcb77', weight: 25 },
];

const PASSING_SCORES = {
  novice: 70,
  easy: 75,
  medium: 80,
  hard: 85,
  expert: 80,
};

export default function ChallengeEditor({ challenge, completed, onClose, onComplete }) {
  const [code, setCode] = useState(challenge.starterCode);
  const [hintIndex, setHintIndex] = useState(-1);
  const [showCheatsheet, setShowCheatsheet] = useState(false);
  const [scores, setScores] = useState(null);
  const [aiFeedback, setAiFeedback] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [tab, setTab] = useState('preview');
  const [targetSrcdoc, setTargetSrcdoc] = useState('');
  const userPreviewRef = useRef(null);
  const dc = DIFFICULTY_COLORS[challenge.difficulty];

  // Ambil target preview dari Supabase (hanya untuk render, bukan expose code)
  useEffect(() => {
    async function loadPreview() {
      const res = await fetch(
        `${SUPABASE_URL}/functions/v1/score-challenge`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify({ challengeId: challenge.id, userCode: '<!-- preview -->', previewOnly: true }),
        }
      );
      const data = await res.json();
      if (data.targetPreview) setTargetSrcdoc(data.targetPreview);
    }
    loadPreview();
  }, [challenge.id]);

  // Update live preview
  useEffect(() => {
    if (userPreviewRef.current) {
      userPreviewRef.current.srcdoc = code;
    }
  }, [code]);

  const revealNextHint = () => {
    setHintIndex(prev => Math.min(prev + 1, challenge.hints.length - 1));
  };

  const analyzeWithAI = async () => {
    setAiLoading(true);
    setTab('ai');
    setScores(null);
    setAiFeedback('');

    try {
      const res = await fetch(
        `${SUPABASE_URL}/functions/v1/score-challenge`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify({ challengeId: challenge.id, userCode: code }),
        }
      );
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setScores(data.scores);
      setAiFeedback({ feedback: data.feedback, topFix: data.topFix, overall: data.overall });
    } catch (e) {
      setAiFeedback({ feedback: '⚠️ Could not connect to AI. Try again.', topFix: '', overall: null });
    }
    setAiLoading(false);
  };

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 100, background: 'rgba(5,4,15,0.96)', backdropFilter: 'blur(8px)', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 20px', background: '#13112a', borderBottom: '1px solid #2d2b50', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button onClick={onClose} style={{ width: 32, height: 32, borderRadius: 8, background: 'rgba(255,255,255,0.06)', border: '1px solid #2d2b50', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <X size={16} color="#9ca3af" />
          </button>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 15, fontWeight: 800, color: 'white' }}>{challenge.title}</span>
              <span style={{ fontSize: 11, fontWeight: 700, padding: '2px 9px', borderRadius: 20, background: dc.bg, border: `1px solid ${dc.border}`, color: dc.text, textTransform: 'capitalize' }}>{challenge.difficulty}</span>
              <span style={{ fontSize: 11, color: '#6b7280', padding: '2px 9px', borderRadius: 20, background: 'rgba(255,255,255,0.04)', border: '1px solid #2d2b50' }}>{challenge.category}</span>
            </div>
            <p style={{ fontSize: 12, color: '#6b7280', marginTop: 2 }}>{challenge.description}</p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {hintIndex < challenge.hints.length - 1 && (
            <button onClick={revealNextHint}
              style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 14px', borderRadius: 8, background: 'rgba(255,217,61,0.12)', border: '1px solid rgba(255,217,61,0.3)', color: '#ffd93d', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>
              <Lightbulb size={14} />
              Hint ({hintIndex + 2}/{challenge.hints.length})
            </button>
          )}

          <button onClick={() => setShowCheatsheet(v => !v)}
            style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 14px', borderRadius: 8, background: showCheatsheet ? 'rgba(77,150,255,0.15)' : 'rgba(255,255,255,0.06)', border: `1px solid ${showCheatsheet ? 'rgba(77,150,255,0.35)' : '#2d2b50'}`, color: showCheatsheet ? '#4d96ff' : '#9ca3af', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>
            <BookOpen size={14} />
            Cheat Sheet
          </button>

          <button onClick={analyzeWithAI} disabled={aiLoading}
            style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 14px', borderRadius: 8, background: 'rgba(199,125,255,0.15)', border: '1px solid rgba(199,125,255,0.35)', color: '#c77dff', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>
            {aiLoading ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}
            AI Score
          </button>

          {!completed && (() => {
            const passingScore = PASSING_SCORES[challenge.difficulty];
            const currentScore = aiFeedback?.overall ?? null;
            const hasPassed = currentScore !== null && currentScore >= passingScore;
            const hasScored = currentScore !== null;

            if (hasPassed) return (
              <button onClick={() => { onComplete(challenge); onClose(); }}
                style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 16px', borderRadius: 8, background: 'linear-gradient(135deg, #6bcb77, #4d96ff)', border: 'none', color: 'white', fontSize: 12, fontWeight: 700, cursor: 'pointer', boxShadow: '0 4px 12px rgba(107,203,119,0.3)' }}>
                <CheckCircle2 size={14} />
                Complete +{challenge.xp} XP
              </button>
            );

            if (hasScored && !hasPassed) return (
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 16px', borderRadius: 8, background: 'rgba(255,107,107,0.12)', border: '1px solid rgba(255,107,107,0.3)', cursor: 'not-allowed' }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: '#ff6b6b' }}>Need {passingScore}+ to pass (got {currentScore})</span>
              </div>
            );

            return (
              <div title={`Score ${passingScore}+ with AI to unlock`}
                style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 16px', borderRadius: 8, background: 'rgba(255,255,255,0.04)', border: '1px solid #2d2b50', cursor: 'not-allowed' }}>
                <Sparkles size={14} color="#6b7280" />
                <span style={{ fontSize: 12, fontWeight: 700, color: '#6b7280' }}>Score {passingScore}+ to complete</span>
              </div>
            );
          })()}
          {completed && <span style={{ fontSize: 13, color: '#4ade80', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4 }}><CheckCircle2 size={15} /> Completed</span>}
        </div>
      </div>

      {/* Hints bar */}
      {hintIndex >= 0 && (
        <div style={{ background: 'rgba(255,217,61,0.07)', borderBottom: '1px solid rgba(255,217,61,0.2)', padding: '8px 20px', flexShrink: 0 }}>
          {challenge.hints.slice(0, hintIndex + 1).map((h, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: i < hintIndex ? 4 : 0 }}>
              <Lightbulb size={13} color="#ffd93d" style={{ marginTop: 2, flexShrink: 0 }} />
              <span style={{ fontSize: 13, color: '#fcd34d' }}><strong>Hint {i + 1}:</strong> {h}</span>
            </div>
          ))}
        </div>
      )}

      {/* Cheatsheet */}
      {showCheatsheet && (
        <div style={{ background: '#0d0b1f', borderBottom: '1px solid #2d2b50', padding: '14px 20px', flexShrink: 0, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          {challenge.cheatsheet.map((item, i) => (
            <div key={i} style={{ background: '#13112a', border: '1px solid #2d2b50', borderRadius: 10, padding: '10px 14px', minWidth: 200, maxWidth: 320 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#4d96ff', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{item.title}</div>
              <pre style={{ fontSize: 11, color: '#a5b4fc', fontFamily: "'Fira Code', monospace", whiteSpace: 'pre-wrap', lineHeight: 1.5 }}>{item.code}</pre>
            </div>
          ))}
        </div>
      )}

      {/* Main 3-pane */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden', minHeight: 0 }}>
        {/* Pane 1: Target Preview */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', borderRight: '1px solid #2d2b50', minWidth: 0 }}>
          <div style={{ padding: '8px 14px', background: '#0d0b1f', borderBottom: '1px solid #2d2b50', display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#ff6b6b' }} />
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#ffd93d' }} />
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#6bcb77' }} />
            <span style={{ fontSize: 11, color: '#6b7280', fontWeight: 600, marginLeft: 4 }}>TARGET — Match this!</span>
          </div>
          {targetSrcdoc
            ? <iframe srcDoc={targetSrcdoc} sandbox="allow-scripts" style={{ flex: 1, border: 'none', background: 'white' }} title="Target" />
            : <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Loader2 size={24} color="#6b7280" style={{ animation: 'spin 1s linear infinite' }} /></div>
          }
        </div>

        {/* Pane 2: Code Editor */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', borderRight: '1px solid #2d2b50', minWidth: 0 }}>
          <div style={{ padding: '8px 14px', background: '#0d0b1f', borderBottom: '1px solid #2d2b50', flexShrink: 0 }}>
            <span style={{ fontSize: 11, color: '#6b7280', fontWeight: 600 }}>YOUR CODE</span>
          </div>
          <textarea
            className="code-textarea"
            value={code}
            onChange={e => setCode(e.target.value)}
            spellCheck={false}
            style={{ flex: 1, resize: 'none', border: 'none', outline: 'none' }}
          />
        </div>

        {/* Pane 3: Preview / AI */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          <div style={{ padding: '8px 14px', background: '#0d0b1f', borderBottom: '1px solid #2d2b50', display: 'flex', gap: 8, flexShrink: 0 }}>
            {['preview', 'ai'].map(t => (
              <button key={t} onClick={() => setTab(t)}
                style={{ fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 6, cursor: 'pointer', border: 'none',
                  background: tab === t ? 'rgba(108,99,255,0.25)' : 'transparent',
                  color: tab === t ? 'white' : '#6b7280',
                }}>
                {t === 'preview' ? 'YOUR RESULT' : '🤖 AI SCORE'}
              </button>
            ))}
          </div>

          {tab === 'preview' && (
            <iframe ref={userPreviewRef} srcDoc={code} sandbox="allow-scripts" style={{ flex: 1, border: 'none', background: 'white' }} title="Your result" />
          )}

          {tab === 'ai' && (
            <div style={{ flex: 1, overflowY: 'auto', padding: 20 }}>
              {aiLoading && (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 12 }}>
                  <Loader2 size={32} color="#c77dff" style={{ animation: 'spin 1s linear infinite' }} />
                  <p style={{ color: '#9ca3af', fontSize: 13 }}>Analyzing your code...</p>
                </div>
              )}

              {!aiLoading && !scores && !aiFeedback && (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 12, textAlign: 'center' }}>
                  <div style={{ width: 56, height: 56, borderRadius: 16, background: 'rgba(199,125,255,0.1)', border: '1px solid rgba(199,125,255,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Sparkles size={26} color="#c77dff" />
                  </div>
                  <p style={{ color: 'white', fontWeight: 700, fontSize: 15 }}>AI Score Breakdown</p>
                  <p style={{ color: '#6b7280', fontSize: 13, maxWidth: 220 }}>Click "AI Score" above to get a detailed breakdown of how close your code is to the target.</p>
                </div>
              )}

              {!aiLoading && scores && aiFeedback && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <div style={{ background: '#13112a', border: '1px solid #2d2b50', borderRadius: 14, padding: 18, textAlign: 'center' }}>
                    <div style={{ fontSize: 13, color: '#9ca3af', fontWeight: 700, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '1px' }}>Overall Score</div>
                    <div style={{ fontSize: 52, fontWeight: 900, color: aiFeedback.overall >= 80 ? '#6bcb77' : aiFeedback.overall >= 50 ? '#ffd93d' : '#ff6b6b', lineHeight: 1 }}>
                      {aiFeedback.overall}
                    </div>
                    <div style={{ fontSize: 13, color: '#6b7280' }}>/ 100</div>
                  </div>

                  <div style={{ background: '#13112a', border: '1px solid #2d2b50', borderRadius: 14, padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {SCORE_CATEGORIES.map(cat => (
                      <div key={cat.key}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                          <span style={{ fontSize: 12, color: '#d1d5db', fontWeight: 600 }}>{cat.label}</span>
                          <span style={{ fontSize: 12, fontWeight: 700, color: cat.color }}>{scores[cat.key]}</span>
                        </div>
                        <div className="score-bar-track">
                          <div className="score-bar-fill" style={{ width: `${scores[cat.key]}%`, background: cat.color }} />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div style={{ background: 'rgba(199,125,255,0.07)', border: '1px solid rgba(199,125,255,0.2)', borderRadius: 14, padding: 16 }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: '#c77dff', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Feedback</div>
                    <p style={{ fontSize: 13, color: '#d1d5db', lineHeight: 1.6 }}>{aiFeedback.feedback}</p>
                  </div>

                  {aiFeedback.topFix && (
                    <div style={{ background: 'rgba(255,217,61,0.07)', border: '1px solid rgba(255,217,61,0.2)', borderRadius: 14, padding: 16 }}>
                      <div style={{ fontSize: 12, fontWeight: 700, color: '#ffd93d', marginBottom: 6 }}>🎯 Top Fix</div>
                      <p style={{ fontSize: 13, color: '#d1d5db', lineHeight: 1.6 }}>{aiFeedback.topFix}</p>
                    </div>
                  )}

                  <button onClick={analyzeWithAI}
                    style={{ padding: '10px', borderRadius: 10, background: 'rgba(199,125,255,0.12)', border: '1px solid rgba(199,125,255,0.3)', color: '#c77dff', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
                    Re-analyze
                  </button>
                </div>
              )}

              {!aiLoading && !scores && aiFeedback?.feedback?.startsWith('⚠️') && (
                <div style={{ padding: 16, background: 'rgba(255,107,107,0.08)', border: '1px solid rgba(255,107,107,0.2)', borderRadius: 12 }}>
                  <p style={{ fontSize: 13, color: '#fca5a5' }}>{aiFeedback.feedback}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
