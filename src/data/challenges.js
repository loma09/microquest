// Challenges data — targetCode disimpan aman di Supabase, tidak ada di frontend
// - starterCode: what user starts with
// - cheatsheet: relevant CSS/JS tips

export const CHALLENGES = [
  // ─── NOVICE ──────────────────────────────────────────────
  {
    id: 'n1',
    title: 'Gradient Button',
    category: 'CSS',
    difficulty: 'novice',
    xp: 40,
    description: 'Recreate this gradient button with a hover effect. The button should glow and slightly lift on hover.',

    starterCode: `<!DOCTYPE html>
<html>
<head>
<style>
  body { display:flex; align-items:center; justify-content:center; min-height:100vh; background:#0f0e1a; margin:0; font-family:sans-serif; }
  .btn {
    padding: 14px 36px;
    font-size: 16px;
    /* Add your styles here */
  }
</style>
</head>
<body>
  <button class="btn">Get Started</button>
</body>
</html>`,
    hints: [
      'Use linear-gradient(135deg, color1, color2) for the background.',
      'Add box-shadow with a color matching your gradient for the glow effect.',
      'Use transform: translateY(-3px) on :hover to make it lift.',
    ],
    cheatsheet: [
      { title: 'Gradient background', code: 'background: linear-gradient(135deg, #6c63ff, #e040fb);' },
      { title: 'Glow shadow', code: 'box-shadow: 0 4px 15px rgba(108, 99, 255, 0.4);' },
      { title: 'Smooth hover lift', code: 'transition: transform 0.2s ease;\n.btn:hover { transform: translateY(-3px); }' },
      { title: 'Rounded pill shape', code: 'border-radius: 50px;' },
    ],
  },
  {
    id: 'n2',
    title: 'Avatar Badge',
    category: 'CSS',
    difficulty: 'novice',
    xp: 50,
    description: 'Build a user avatar with a green "online" status badge in the bottom right corner.',

    starterCode: `<!DOCTYPE html>
<html>
<head>
<style>
  body { display:flex; align-items:center; justify-content:center; min-height:100vh; background:#1a1a2e; margin:0; }
  .avatar-wrap { position: relative; display: inline-block; }
  .avatar {
    width: 80px; height: 80px;
    border-radius: 50%;
    /* Add gradient and text styles */
  }
  .badge {
    /* Position this at bottom-right of avatar */
  }
</style>
</head>
<body>
  <div class="avatar-wrap">
    <div class="avatar">A</div>
    <div class="badge"></div>
  </div>
</body>
</html>`,
    hints: [
      'The parent needs position: relative so the badge can be positioned absolutely inside it.',
      'Use position: absolute; bottom: 3px; right: 3px on the badge.',
      'Add border matching the background color to create the "cut out" ring effect.',
    ],
    cheatsheet: [
      { title: 'Absolute positioning', code: 'position: relative; /* parent */\nposition: absolute; bottom: 3px; right: 3px; /* child */' },
      { title: 'Circle shape', code: 'border-radius: 50%;' },
      { title: 'Glow effect', code: 'box-shadow: 0 0 8px rgba(74, 222, 128, 0.6);' },
      { title: 'Border ring trick', code: 'border: 3px solid #background-color;' },
    ],
  },

  // ─── EASY ────────────────────────────────────────────────
  {
    id: 'e1',
    title: 'Pricing Card',
    category: 'CSS',
    difficulty: 'easy',
    xp: 70,
    description: 'Recreate this pricing card with a "Popular" badge, feature list, and a CTA button.',

    starterCode: `<!DOCTYPE html>
<html>
<head>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { display:flex; align-items:center; justify-content:center; min-height:100vh; background:#0f0e1a; font-family: 'Segoe UI', sans-serif; }
  .card {
    width: 280px;
    padding: 32px;
    border-radius: 20px;
    /* Style the card */
  }
  /* Add more styles */
</style>
</head>
<body>
<div class="card">
  <div class="badge">Most Popular</div>
  <div class="plan">Pro Plan</div>
  <div class="price">$29<span>/mo</span></div>
  <div class="divider"></div>
  <ul class="features">
    <li><div class="check"></div>Unlimited projects</li>
    <li><div class="check"></div>Priority support</li>
    <li><div class="check"></div>Advanced analytics</li>
    <li><div class="check"></div>Custom domain</li>
  </ul>
  <button class="btn">Get Started</button>
</div>
</body>
</html>`,
    hints: [
      'The "Most Popular" badge uses position: absolute; top: -12px; left: 50%; transform: translateX(-50%) to center it on the top edge.',
      'The card background is a subtle linear-gradient, not a flat color.',
      'The checkmarks are pseudo-elements (::after) on a small circle div.',
    ],
    cheatsheet: [
      { title: 'Center absolute element horizontally', code: 'left: 50%;\ntransform: translateX(-50%);' },
      { title: 'Subtle card border', code: 'border: 1px solid rgba(108,99,255,0.3);' },
      { title: 'Pseudo-element content', code: '.check::after { content: "✓"; }' },
      { title: 'Full width button', code: 'width: 100%;' },
    ],
  },
  {
    id: 'e2',
    title: 'Glassmorphism Card',
    category: 'CSS',
    difficulty: 'easy',
    xp: 80,
    description: 'Build a frosted glass card floating over a colorful gradient background. Classic glassmorphism effect.',

    starterCode: `<!DOCTYPE html>
<html>
<head>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { display:flex; align-items:center; justify-content:center; min-height:100vh; background: linear-gradient(135deg, #667eea, #764ba2, #f093fb); font-family: 'Segoe UI', sans-serif; }
  .card {
    width: 320px;
    padding: 36px;
    border-radius: 24px;
    /* Add glassmorphism effect */
  }
</style>
</head>
<body>
  <div class="card">
    <div class="avatar"></div>
    <h2>Sarah Johnson</h2>
    <p>Senior UI Designer crafting beautiful digital experiences for modern products.</p>
    <div class="tags">
      <span class="tag">UI Design</span>
      <span class="tag">Figma</span>
      <span class="tag">Branding</span>
    </div>
    <button class="btn">View Profile</button>
  </div>
</body>
</html>`,
    hints: [
      'The key glassmorphism properties are: background: rgba(255,255,255,0.1) and backdrop-filter: blur(16px).',
      'Add a subtle white border: border: 1px solid rgba(255,255,255,0.25).',
      'The colorful background orbs use position: fixed with filter: blur().',
    ],
    cheatsheet: [
      { title: 'Glassmorphism core', code: 'background: rgba(255,255,255,0.1);\nbackdrop-filter: blur(16px);\n-webkit-backdrop-filter: blur(16px);' },
      { title: 'Glass border', code: 'border: 1px solid rgba(255,255,255,0.25);' },
      { title: 'Background orb', code: 'position: fixed; border-radius: 50%;\nfilter: blur(60px); opacity: 0.5;' },
    ],
  },

  // ─── MEDIUM ──────────────────────────────────────────────
  {
    id: 'm1',
    title: 'Login Form',
    category: 'HTML + CSS',
    difficulty: 'medium',
    xp: 100,
    description: 'Build a complete dark-themed login form with email, password fields, a "Remember me" checkbox, and social login buttons.',

    starterCode: `<!DOCTYPE html>
<html>
<head>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { display:flex; align-items:center; justify-content:center; min-height:100vh; background:#0a0914; font-family:'Segoe UI',sans-serif; }
  .form-card {
    width: 380px;
    padding: 40px;
    /* Style the card */
  }
  /* Add more styles */
</style>
</head>
<body>
<div class="form-card">
  <h2>Welcome back</h2>
  <p class="sub">Sign in to your account</p>
  <label>Email address</label>
  <div class="input-wrap"><input type="email" placeholder="you@example.com" /></div>
  <label>Password</label>
  <div class="input-wrap"><input type="password" placeholder="••••••••" /></div>
  <div class="row">
    <label class="check-label"><input type="checkbox" /> Remember me</label>
    <a href="#" class="forgot">Forgot password?</a>
  </div>
  <button class="btn-main">Sign In</button>
  <div class="divider"><span>or continue with</span></div>
  <div class="socials">
    <button class="social-btn">Google</button>
    <button class="social-btn">GitHub</button>
  </div>
  <div class="signup">Don't have an account? <a href="#">Sign up</a></div>
</div>
</body>
</html>`,
    hints: [
      'Style inputs with background: #0a0914 and a border that changes color on :focus.',
      'The divider uses ::before and ::after pseudo-elements with flex:1 and height:1px.',
      'Use display:flex with justify-content:space-between for the "Remember me" row.',
    ],
    cheatsheet: [
      { title: 'Input focus border', code: 'input:focus { border-color: #6c63ff; outline: none; }' },
      { title: 'Flex divider with text', code: '.divider { display:flex; align-items:center; gap:12px; }\n.divider::before, .divider::after { content:""; flex:1; height:1px; background:#2d2b50; }' },
      { title: 'Checkbox accent color', code: 'input[type=checkbox] { accent-color: #6c63ff; }' },
    ],
  },
  {
    id: 'm2',
    title: 'Animated Navbar',
    category: 'CSS + JS',
    difficulty: 'medium',
    xp: 110,
    description: 'Build a navbar that becomes solid with a blur effect when scrolled down. Also includes a mobile hamburger menu toggle.',

    starterCode: `<!DOCTYPE html>
<html>
<head>
<style>
  * { box-sizing:border-box; margin:0; padding:0; }
  body { font-family:'Segoe UI',sans-serif; background:#0a0914; color:white; }
  nav {
    position: fixed; top:0; left:0; right:0;
    display: flex; align-items:center; justify-content:space-between;
    padding: 18px 40px;
    /* Add transition */
  }
  nav.scrolled {
    /* Style the scrolled state */
  }
  .logo { font-size:20px; font-weight:800; }
  .links { display:flex; gap:28px; list-style:none; }
  .links a { color:#d1d5db; text-decoration:none; font-size:14px; }
  .cta { padding:9px 22px; border:none; border-radius:8px; color:white; cursor:pointer; }
</style>
</head>
<body>
<nav id="nav">
  <div class="logo">MicroQuest</div>
  <ul class="links">
    <li><a href="#">Home</a></li>
    <li><a href="#">Challenges</a></li>
    <li><a href="#">Leaderboard</a></li>
  </ul>
  <button class="cta">Start Learning</button>
</nav>
<div style="height:200vh; padding-top:140px; display:flex; justify-content:center;">
  <p style="color:#6b7280">↓ Scroll down to see the navbar change</p>
</div>
<script>
  window.addEventListener('scroll', () => {
    // Toggle 'scrolled' class based on scroll position
  });
</script>
</body>
</html>`,
    hints: [
      'Listen for the scroll event and check window.scrollY > 50 to toggle a CSS class.',
      'Use classList.toggle("scrolled", condition) — it adds the class if condition is true, removes if false.',
      'backdrop-filter: blur() only works if the background has some transparency (rgba).',
    ],
    cheatsheet: [
      { title: 'Scroll event listener', code: 'window.addEventListener("scroll", () => {\n  el.classList.toggle("active", window.scrollY > 50);\n});' },
      { title: 'Blur + transparent bg', code: 'background: rgba(10,9,20,0.85);\nbackdrop-filter: blur(12px);' },
      { title: 'Gradient text', code: 'background: linear-gradient(135deg, #6c63ff, #e040fb);\n-webkit-background-clip: text;\n-webkit-text-fill-color: transparent;' },
    ],
  },

  // ─── HARD ────────────────────────────────────────────────
  {
    id: 'h1',
    title: 'Interactive Todo App',
    category: 'HTML + CSS + JS',
    difficulty: 'hard',
    xp: 180,
    description: 'Build a fully functional todo app: add tasks, mark complete (strikethrough), delete tasks, and show a count of remaining items.',

    starterCode: `<!DOCTYPE html>
<html>
<head>
<style>
  * { box-sizing:border-box; margin:0; padding:0; }
  body { display:flex; align-items:center; justify-content:center; min-height:100vh; background:#0a0914; font-family:'Segoe UI',sans-serif; }
  .app { background:#13112a; border-radius:24px; padding:32px; width:420px; }
  h1 { color:white; font-size:22px; margin-bottom:6px; }
  /* Add more styles */
</style>
</head>
<body>
<div class="app">
  <h1>My Tasks</h1>
  <p id="count">0 tasks remaining</p>
  <div class="input-row">
    <input type="text" id="input" placeholder="Add a new task..." />
    <button onclick="addTodo()">+</button>
  </div>
  <ul id="list"></ul>
</div>
<script>
  let todos = [];

  function addTodo() {
    // Get input value, push to todos array, render
  }

  function toggle(id) {
    // Toggle done state
  }

  function remove(id) {
    // Remove from array
  }

  function render() {
    // Update the DOM
  }
</script>
</body>
</html>`,
    hints: [
      'Store todos as an array of objects: { id, text, done }. Re-render the whole list on every change.',
      'Use template literals to generate the HTML for each todo item.',
      'For the strikethrough, toggle a CSS class (e.g. "done") and use text-decoration: line-through.',
    ],
    cheatsheet: [
      { title: 'Toggle array item property', code: 'todos = todos.map(t =>\n  t.id === id ? {...t, done: !t.done} : t\n);' },
      { title: 'Filter out item', code: 'todos = todos.filter(t => t.id !== id);' },
      { title: 'Render list with template literals', code: 'list.innerHTML = todos.map(t => `\n  <li class="${t.done ? "done" : ""}">${t.text}</li>\n`).join("");' },
      { title: 'Enter key listener', code: 'input.addEventListener("keydown", e => {\n  if (e.key === "Enter") addTodo();\n});' },
    ],
  },

  // ─── EXPERT ──────────────────────────────────────────────
  {
    id: 'x1',
    title: 'Dashboard Layout',
    category: 'HTML + CSS',
    difficulty: 'expert',
    xp: 250,
    description: 'Build a full admin dashboard layout: sidebar with nav links, top bar with search + avatar, and a main content area with stat cards.',

    starterCode: `<!DOCTYPE html>
<html>
<head>
<style>
  * { box-sizing:border-box; margin:0; padding:0; }
  body { font-family:'Segoe UI',sans-serif; background:#0a0914; color:white; display:flex; height:100vh; }
  .sidebar { width:220px; background:#13112a; padding:24px 16px; }
  .main { flex:1; display:flex; flex-direction:column; }
  /* Add more styles */
</style>
</head>
<body>
<div class="sidebar">
  <div class="logo">MicroQuest</div>
  <!-- Nav links -->
</div>
<div class="main">
  <div class="topbar"><!-- Top bar --></div>
  <div class="content">
    <div class="stats"><!-- 3 stat cards --></div>
    <div class="activity"><!-- Activity list --></div>
  </div>
</div>
</body>
</html>`,
    hints: [
      'Use display:flex on body with the sidebar as a fixed-width child (flex-shrink:0) and main as flex:1.',
      'The main area is also display:flex; flex-direction:column — topbar is fixed height, content is flex:1; overflow-y:auto.',
      'For the stat cards grid, use display:grid; grid-template-columns:repeat(3,1fr); gap:16px.',
    ],
    cheatsheet: [
      { title: 'Fixed sidebar + fluid main', code: 'body { display: flex; height: 100vh; }\n.sidebar { width: 220px; flex-shrink: 0; }\n.main { flex: 1; }' },
      { title: 'Scrollable content area', code: '.main { display:flex; flex-direction:column; }\n.content { flex:1; overflow-y:auto; }' },
      { title: '3-column grid', code: 'display: grid;\ngrid-template-columns: repeat(3, 1fr);\ngap: 16px;' },
      { title: 'Gradient text', code: 'background: linear-gradient(135deg, #6c63ff, #e040fb);\n-webkit-background-clip: text;\n-webkit-text-fill-color: transparent;' },
    ],
  },
];

export const DIFFICULTY_ORDER = ['novice', 'easy', 'medium', 'hard', 'expert'];

export const DIFFICULTY_COLORS = {
  novice:  { bg: 'rgba(107,203,119,0.12)', border: 'rgba(107,203,119,0.35)', text: '#6bcb77', label: 'Novice' },
  easy:    { bg: 'rgba(77,150,255,0.12)',  border: 'rgba(77,150,255,0.35)',  text: '#4d96ff', label: 'Easy' },
  medium:  { bg: 'rgba(255,217,61,0.12)',  border: 'rgba(255,217,61,0.35)',  text: '#ffd93d', label: 'Medium' },
  hard:    { bg: 'rgba(255,107,107,0.12)', border: 'rgba(255,107,107,0.35)', text: '#ff6b6b', label: 'Hard' },
  expert:  { bg: 'rgba(199,125,255,0.12)', border: 'rgba(199,125,255,0.35)', text: '#c77dff', label: 'Expert' },
};

export const BADGES = [
  { id: 'first', icon: '⚡', name: 'First Quest', desc: 'Complete your first challenge', condition: s => s.completed >= 1 },
  { id: 'streak3', icon: '🔥', name: 'On Fire', desc: '3-day streak', condition: s => s.streak >= 3 },
  { id: 'novice_done', icon: '🌱', name: 'Sprout', desc: 'Finish all Novice challenges', condition: s => s.noviceDone >= 2 },
  { id: 'css_master', icon: '🎨', name: 'CSS Wizard', desc: 'Complete 3 CSS challenges', condition: s => s.cssDone >= 3 },
  { id: 'js_hero', icon: '💻', name: 'JS Hero', desc: 'Complete a JS challenge', condition: s => s.jsDone >= 1 },
  { id: 'hard_mode', icon: '💀', name: 'Hardcore', desc: 'Complete a Hard challenge', condition: s => s.hardDone >= 1 },
  { id: 'expert', icon: '👑', name: 'Expert', desc: 'Complete an Expert challenge', condition: s => s.expertDone >= 1 },
  { id: 'xp500', icon: '🏆', name: 'XP King', desc: 'Earn 500+ XP', condition: s => s.xp >= 500 },
];

export const LEVELS = [
  { level: 1, name: 'Novice',     minXP: 0,    color: '#9ca3af' },
  { level: 2, name: 'Learner',    minXP: 100,  color: '#6bcb77' },
  { level: 3, name: 'Coder',      minXP: 300,  color: '#4d96ff' },
  { level: 4, name: 'Builder',    minXP: 600,  color: '#c77dff' },
  { level: 5, name: 'Craftsman',  minXP: 1000, color: '#ffd93d' },
  { level: 6, name: 'Legend',     minXP: 1800, color: '#ff6b6b' },
];

export function getLevel(xp) {
  return [...LEVELS].reverse().find(l => xp >= l.minXP) || LEVELS[0];
}