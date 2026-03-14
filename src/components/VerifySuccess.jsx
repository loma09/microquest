import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

export default function VerifySuccess({ onGoLogin }) {
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    // Sign out dulu biar user harus login manual
    supabase.auth.signOut();

    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          onGoLogin();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: '#0a0914', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Segoe UI', sans-serif", padding: 20 }}>
      <div style={{ background: '#13112a', border: '1px solid #2d2b50', borderRadius: 24, padding: 40, width: '100%', maxWidth: 400, textAlign: 'center' }}>

        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 32 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, #6c63ff, #e040fb)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>⚡</div>
          <span style={{ fontSize: 18, fontWeight: 800, color: 'white' }}>MicroQuest</span>
        </div>

        {/* Success icon */}
        <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'rgba(107,203,119,0.15)', border: '2px solid rgba(107,203,119,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, margin: '0 auto 24px' }}>
          ✅
        </div>

        <h2 style={{ color: 'white', fontSize: 24, fontWeight: 800, margin: '0 0 12px' }}>Email Terverifikasi!</h2>
        <p style={{ color: '#9ca3af', fontSize: 15, lineHeight: 1.7, margin: '0 0 32px' }}>
          Akun kamu sudah aktif. Selamat datang di MicroQuest! 🎉<br />
          Siap mulai perjalanan coding kamu?
        </p>

        {/* Countdown */}
        <div style={{ background: '#0a0914', border: '1px solid #2d2b50', borderRadius: 12, padding: '16px 24px', marginBottom: 24 }}>
          <p style={{ color: '#6b7280', fontSize: 13, margin: '0 0 4px' }}>Otomatis ke halaman login dalam</p>
          <p style={{ color: '#6c63ff', fontSize: 32, fontWeight: 800, margin: 0 }}>{countdown}s</p>
        </div>

        <button
          onClick={onGoLogin}
          style={{ width: '100%', padding: 13, border: 'none', borderRadius: 10, background: 'linear-gradient(135deg, #6c63ff, #e040fb)', color: 'white', fontSize: 15, fontWeight: 700, cursor: 'pointer' }}
        >
          Login Sekarang →
        </button>
      </div>
    </div>
  );
}