import { useState } from 'react';
import { supabase } from '../lib/supabase';

// ── Sub-components di luar AuthPage ──────────────────────────────
function Label({ children }) {
  return (
    <label style={{ color: '#d1d5db', fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>
      {children}
    </label>
  );
}

function Input({ type, placeholder, value, onChange, onEnter }) {
  return (
    <input
      style={{ width: '100%', padding: '12px 16px', background: '#0a0914', border: '1px solid #2d2b50', borderRadius: 10, color: 'white', fontSize: 14, outline: 'none', transition: 'border 0.2s', marginBottom: 14, boxSizing: 'border-box' }}
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={e => onChange(e.target.value)}
      onFocus={e => e.target.style.borderColor = '#6c63ff'}
      onBlur={e => e.target.style.borderColor = '#2d2b50'}
      onKeyDown={e => e.key === 'Enter' && onEnter?.()}
    />
  );
}

function Alert({ message }) {
  if (!message?.text) return null;
  const isSuccess = message.type === 'success';
  return (
    <div style={{ padding: '10px 14px', borderRadius: 8, marginBottom: 14, background: isSuccess ? 'rgba(107,203,119,0.1)' : 'rgba(255,107,107,0.1)', border: `1px solid ${isSuccess ? 'rgba(107,203,119,0.3)' : 'rgba(255,107,107,0.3)'}` }}>
      <p style={{ fontSize: 13, color: isSuccess ? '#6bcb77' : '#fca5a5', margin: 0 }}>{message.text}</p>
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────────
export default function AuthPage({ onLogin }) {
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  const showMsg = (text, type = 'error') => setMessage({ text, type });

  const switchMode = (newMode) => {
    setMode(newMode);
    setMessage({ text: '', type: '' });
    setPassword('');
    setConfirmPassword('');
  };

  const handleLogin = async () => {
    if (!email || !password) return showMsg('Email dan password wajib diisi.');
    setLoading(true);
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) {
      if (error.message.includes('Email not confirmed')) return showMsg('Email belum diverifikasi. Cek inbox kamu.');
      if (error.message.includes('Invalid login credentials')) return showMsg('Email atau password salah.');
      return showMsg(error.message);
    }
    onLogin(data.user);
  };
  

  const handleRegister = async () => {
  if (!username || !email || !password || !confirmPassword) return showMsg('Semua field wajib diisi.');
  if (password.length < 6) return showMsg('Password minimal 6 karakter.');
  if (password !== confirmPassword) return showMsg('Konfirmasi password tidak cocok.');
  setLoading(true);
  const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { username } } });
  setLoading(false);
  if (error) {
    if (
      error.message.includes('already registered') ||
      error.message.includes('already been registered') ||
      error.message.includes('User already registered') ||
      error.status === 422
    ) return showMsg('Email ini sudah terdaftar. Silakan login.');
    return showMsg(error.message);
  }
  // Supabase return success tapi identitiesnya kosong = email sudah terdaftar
  if (data?.user?.identities?.length === 0) {
    return showMsg('Email ini sudah terdaftar. Silakan login.');
  }
  showMsg('Cek email kamu untuk verifikasi akun!', 'success');
  setMode('verify');
};

  const handleForgot = async () => {
    if (!email) return showMsg('Masukkan email kamu.');
    setLoading(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin + '?reset=true' });
    setLoading(false);
    if (error) return showMsg(error.message);
    showMsg('Link reset password sudah dikirim ke email kamu!', 'success');
  };

  const btnStyle = {
    width: '100%', padding: 13, border: 'none', borderRadius: 10,
    background: 'linear-gradient(135deg, #6c63ff, #e040fb)',
    color: 'white', fontSize: 15, fontWeight: 700,
    cursor: loading ? 'not-allowed' : 'pointer', marginBottom: 14,
    opacity: loading ? 0.7 : 1,
  };

  const linkBtn = { color: '#6c63ff', cursor: 'pointer', fontWeight: 700, background: 'none', border: 'none', fontSize: 13, padding: 0 };

  return (
    <div style={{ minHeight: '100vh', background: '#0a0914', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Segoe UI', sans-serif", padding: 20 }}>
      <div style={{ background: '#13112a', border: '1px solid #2d2b50', borderRadius: 24, padding: 40, width: '100%', maxWidth: 400 }}>

        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 28 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, #6c63ff, #e040fb)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>⚡</div>
          <span style={{ fontSize: 18, fontWeight: 800, color: 'white' }}>MicroQuest</span>
        </div>

        {/* Verify */}
        {mode === 'verify' && (
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>📧</div>
            <h2 style={{ color: 'white', fontSize: 20, fontWeight: 800, marginBottom: 8 }}>Cek email kamu!</h2>
            <p style={{ color: '#9ca3af', fontSize: 14, lineHeight: 1.6, marginBottom: 24 }}>
              Link verifikasi dikirim ke <strong style={{ color: 'white' }}>{email}</strong>.<br />Klik link tersebut untuk mengaktifkan akun.
            </p>
            <button style={linkBtn} onClick={() => switchMode('login')}>← Kembali ke Login</button>
          </div>
        )}

        {/* Login */}
        {mode === 'login' && (
          <>
            <h2 style={{ color: 'white', fontSize: 22, fontWeight: 800, marginBottom: 6 }}>Welcome back</h2>
            <p style={{ color: '#9ca3af', fontSize: 14, marginBottom: 24 }}>Login ke akun kamu</p>
            <Label>Email</Label>
            <Input type="email" placeholder="you@example.com" value={email} onChange={setEmail} />
            <Label>Password</Label>
            <Input type="password" placeholder="••••••••" value={password} onChange={setPassword} onEnter={handleLogin} />
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 18, marginTop: -8 }}>
              <button style={linkBtn} onClick={() => switchMode('forgot')}>Lupa password?</button>
            </div>
            <Alert message={message} />
            <button style={btnStyle} onClick={handleLogin} disabled={loading}>{loading ? 'Loading...' : 'Sign In'}</button>
            <p style={{ textAlign: 'center', color: '#9ca3af', fontSize: 13 }}>
              Belum punya akun? <button style={linkBtn} onClick={() => switchMode('register')}>Daftar</button>
            </p>
          </>
        )}

        {/* Register */}
        {mode === 'register' && (
          <>
            <h2 style={{ color: 'white', fontSize: 22, fontWeight: 800, marginBottom: 6 }}>Buat akun</h2>
            <p style={{ color: '#9ca3af', fontSize: 14, marginBottom: 24 }}>Mulai perjalanan coding kamu</p>
            <Label>Username</Label>
            <Input type="text" placeholder="codingmaster99" value={username} onChange={setUsername} />
            <Label>Email</Label>
            <Input type="email" placeholder="you@example.com" value={email} onChange={setEmail} />
            <Label>Password</Label>
            <Input type="password" placeholder="Min. 6 karakter" value={password} onChange={setPassword} />
            <Label>Konfirmasi Password</Label>
            <Input type="password" placeholder="Ulangi password" value={confirmPassword} onChange={setConfirmPassword} onEnter={handleRegister} />
            <Alert message={message} />
            <button style={btnStyle} onClick={handleRegister} disabled={loading}>{loading ? 'Mendaftarkan...' : 'Daftar Sekarang'}</button>
            <p style={{ textAlign: 'center', color: '#9ca3af', fontSize: 13 }}>
              Sudah punya akun? <button style={linkBtn} onClick={() => switchMode('login')}>Login</button>
            </p>
          </>
        )}

        {/* Forgot */}
        {mode === 'forgot' && (
          <>
            <h2 style={{ color: 'white', fontSize: 22, fontWeight: 800, marginBottom: 6 }}>Reset Password</h2>
            <p style={{ color: '#9ca3af', fontSize: 14, marginBottom: 24 }}>Masukkan email kamu, kami kirim link reset.</p>
            <Label>Email</Label>
            <Input type="email" placeholder="you@example.com" value={email} onChange={setEmail} onEnter={handleForgot} />
            <Alert message={message} />
            <button style={btnStyle} onClick={handleForgot} disabled={loading}>{loading ? 'Mengirim...' : 'Kirim Link Reset'}</button>
            <p style={{ textAlign: 'center', color: '#9ca3af', fontSize: 13 }}>
              <button style={linkBtn} onClick={() => switchMode('login')}>← Kembali ke Login</button>
            </p>
          </>
        )}
      </div>
    </div>
  );
}