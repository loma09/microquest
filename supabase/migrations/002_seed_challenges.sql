INSERT INTO challenges (id, title, category, difficulty, xp, description, target_code, starter_code, hints, cheatsheet) VALUES
('n1', 'Gradient Button', 'CSS', 'novice', 40, 'Recreate this gradient button with a hover effect. The button should glow and slightly lift on hover.', 'PCFET0NUWVBFIGh0bWw+CjxodG1sPgo8aGVhZD4KPHN0eWxlPgogIGJvZHkgeyBkaXNwbGF5OmZsZXg7IGFsaWduLWl0ZW1zOmNlbnRlcjsganVzdGlmeS1jb250ZW50OmNlbnRlcjsgbWluLWhlaWdodDoxMDB2aDsgYmFja2dyb3VuZDojMGYwZTFhOyBtYXJnaW46MDsgZm9udC1mYW1pbHk6c2Fucy1zZXJpZjsgfQogIC5idG4gewogICAgcGFkZGluZzogMTRweCAzNnB4OwogICAgZm9udC1zaXplOiAxNnB4OwogICAgZm9udC13ZWlnaHQ6IDcwMDsKICAgIGNvbG9yOiB3aGl0ZTsKICAgIGJvcmRlcjogbm9uZTsKICAgIGJvcmRlci1yYWRpdXM6IDUwcHg7CiAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjNmM2M2ZmLCAjZTA0MGZiKTsKICAgIGN1cnNvcjogcG9pbnRlcjsKICAgIHRyYW5zaXRpb246IHRyYW5zZm9ybSAwLjJzIGVhc2UsIGJveC1zaGFkb3cgMC4ycyBlYXNlOwogICAgYm94LXNoYWRvdzogMCA0cHggMTVweCByZ2JhKDEwOCwgOTksIDI1NSwgMC40KTsKICAgIGxldHRlci1zcGFjaW5nOiAwLjVweDsKICB9CiAgLmJ0bjpob3ZlciB7CiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTNweCk7CiAgICBib3gtc2hhZG93OiAwIDhweCAyNXB4IHJnYmEoMTA4LCA5OSwgMjU1LCAwLjYpOwogIH0KICAuYnRuOmFjdGl2ZSB7IHRyYW5zZm9ybTogdHJhbnNsYXRlWSgwKTsgfQo8L3N0eWxlPgo8L2hlYWQ+Cjxib2R5PgogIDxidXR0b24gY2xhc3M9ImJ0biI+R2V0IFN0YXJ0ZWQ8L2J1dHRvbj4KPC9ib2R5Pgo8L2h0bWw+', $$<!DOCTYPE html>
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
</html>$$, '["Use linear-gradient(135deg, color1, color2) for the background.", "Add box-shadow with a color matching your gradient for the glow effect.", "Use transform: translateY(-3px) on :hover to make it lift."]', '[{"title": "Gradient background", "code": "background: linear-gradient(135deg, #6c63ff, #e040fb);"}, {"title": "Glow shadow", "code": "box-shadow: 0 4px 15px rgba(108, 99, 255, 0.4);"}, {"title": "Rounded pill shape", "code": "border-radius: 50px;"}]'),
('n2', 'Avatar Badge', 'CSS', 'novice', 50, 'Build a user avatar with a green "online" status badge in the bottom right corner.', 'PCFET0NUWVBFIGh0bWw+CjxodG1sPgo8aGVhZD4KPHN0eWxlPgogIGJvZHkgeyBkaXNwbGF5OmZsZXg7IGFsaWduLWl0ZW1zOmNlbnRlcjsganVzdGlmeS1jb250ZW50OmNlbnRlcjsgbWluLWhlaWdodDoxMDB2aDsgYmFja2dyb3VuZDojMWExYTJlOyBtYXJnaW46MDsgfQogIC5hdmF0YXItd3JhcCB7IHBvc2l0aW9uOiByZWxhdGl2ZTsgZGlzcGxheTogaW5saW5lLWJsb2NrOyB9CiAgLmF2YXRhciB7CiAgICB3aWR0aDogODBweDsgaGVpZ2h0OiA4MHB4OwogICAgYm9yZGVyLXJhZGl1czogNTAlOwogICAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzRkOTZmZiwgI2M3N2RmZik7CiAgICBkaXNwbGF5OiBmbGV4OyBhbGlnbi1pdGVtczogY2VudGVyOyBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjsKICAgIGZvbnQtc2l6ZTogMjhweDsgZm9udC13ZWlnaHQ6IDcwMDsgY29sb3I6IHdoaXRlOwogICAgZm9udC1mYW1pbHk6IHNhbnMtc2VyaWY7CiAgICBib3JkZXI6IDNweCBzb2xpZCAjMWExYTJlOwogIH0KICAuYmFkZ2UgewogICAgcG9zaXRpb246IGFic29sdXRlOwogICAgYm90dG9tOiAzcHg7IHJpZ2h0OiAzcHg7CiAgICB3aWR0aDogMThweDsgaGVpZ2h0OiAxOHB4OwogICAgYm9yZGVyLXJhZGl1czogNTAlOwogICAgYmFja2dyb3VuZDogIzRhZGU4MDsKICAgIGJvcmRlcjogM3B4IHNvbGlkICMxYTFhMmU7CiAgICBib3gtc2hhZG93OiAwIDAgOHB4IHJnYmEoNzQsIDIyMiwgMTI4LCAwLjYpOwogIH0KPC9zdHlsZT4KPC9oZWFkPgo8Ym9keT4KICA8ZGl2IGNsYXNzPSJhdmF0YXItd3JhcCI+CiAgICA8ZGl2IGNsYXNzPSJhdmF0YXIiPkE8L2Rpdj4KICAgIDxkaXYgY2xhc3M9ImJhZGdlIj48L2Rpdj4KICA8L2Rpdj4KPC9ib2R5Pgo8L2h0bWw+', $$<!DOCTYPE html>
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
</html>$$, '["The parent needs position: relative so the badge can be positioned absolutely inside it.", "Use position: absolute; bottom: 3px; right: 3px on the badge.", "Add border matching the background color to create the \"cut out\" ring effect."]', '[{"title": "Absolute positioning", "code": "position: relative; /* parent */\\nposition: absolute; bottom: 3px; right: 3px; /* child */"}, {"title": "Circle shape", "code": "border-radius: 50%;"}, {"title": "Glow effect", "code": "box-shadow: 0 0 8px rgba(74, 222, 128, 0.6);"}, {"title": "Border ring trick", "code": "border: 3px solid #background-color;"}]'),
('e1', 'Pricing Card', 'CSS', 'easy', 70, 'Recreate this pricing card with a "Popular" badge, feature list, and a CTA button.', 'PCFET0NUWVBFIGh0bWw+CjxodG1sPgo8aGVhZD4KPHN0eWxlPgogICogeyBib3gtc2l6aW5nOiBib3JkZXItYm94OyBtYXJnaW46IDA7IHBhZGRpbmc6IDA7IH0KICBib2R5IHsgZGlzcGxheTpmbGV4OyBhbGlnbi1pdGVtczpjZW50ZXI7IGp1c3RpZnktY29udGVudDpjZW50ZXI7IG1pbi1oZWlnaHQ6MTAwdmg7IGJhY2tncm91bmQ6IzBmMGUxYTsgZm9udC1mYW1pbHk6ICdTZWdvZSBVSScsIHNhbnMtc2VyaWY7IH0KICAuY2FyZCB7CiAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTYwZGVnLCAjMWUxYjNhLCAjMTYxMzNhKTsKICAgIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMTA4LDk5LDI1NSwwLjMpOwogICAgYm9yZGVyLXJhZGl1czogMjBweDsKICAgIHBhZGRpbmc6IDMycHg7CiAgICB3aWR0aDogMjgwcHg7CiAgICBwb3NpdGlvbjogcmVsYXRpdmU7CiAgICBib3gtc2hhZG93OiAwIDhweCAzMnB4IHJnYmEoMTA4LDk5LDI1NSwwLjE1KTsKICB9CiAgLmJhZGdlIHsKICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTsgdG9wOiAtMTJweDsgbGVmdDogNTAlOyB0cmFuc2Zvcm06IHRyYW5zbGF0ZVgoLTUwJSk7CiAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjNmM2M2ZmLCAjZTA0MGZiKTsKICAgIGNvbG9yOiB3aGl0ZTsgZm9udC1zaXplOiAxMXB4OyBmb250LXdlaWdodDogNzAwOwogICAgcGFkZGluZzogNHB4IDE0cHg7IGJvcmRlci1yYWRpdXM6IDIwcHg7IGxldHRlci1zcGFjaW5nOiAxcHg7IHRleHQtdHJhbnNmb3JtOiB1cHBlcmNhc2U7CiAgfQogIC5wbGFuIHsgY29sb3I6ICNhNzhiZmE7IGZvbnQtc2l6ZTogMTNweDsgZm9udC13ZWlnaHQ6IDcwMDsgdGV4dC10cmFuc2Zvcm06IHVwcGVyY2FzZTsgbGV0dGVyLXNwYWNpbmc6IDEuNXB4OyBtYXJnaW4tYm90dG9tOiA4cHg7IH0KICAucHJpY2UgeyBmb250LXNpemU6IDQ4cHg7IGZvbnQtd2VpZ2h0OiA5MDA7IGNvbG9yOiB3aGl0ZTsgbWFyZ2luLWJvdHRvbTogNHB4OyB9CiAgLnByaWNlIHNwYW4geyBmb250LXNpemU6IDE4cHg7IGZvbnQtd2VpZ2h0OiA0MDA7IGNvbG9yOiAjOWNhM2FmOyB9CiAgLmRpdmlkZXIgeyBoZWlnaHQ6IDFweDsgYmFja2dyb3VuZDogcmdiYSgyNTUsMjU1LDI1NSwwLjA4KTsgbWFyZ2luOiAyMHB4IDA7IH0KICAuZmVhdHVyZXMgeyBsaXN0LXN0eWxlOiBub25lOyBtYXJnaW4tYm90dG9tOiAyNHB4OyB9CiAgLmZlYXR1cmVzIGxpIHsgZGlzcGxheTogZmxleDsgYWxpZ24taXRlbXM6IGNlbnRlcjsgZ2FwOiAxMHB4OyBmb250LXNpemU6IDE0cHg7IGNvbG9yOiAjZDFkNWRiOyBwYWRkaW5nOiA3cHggMDsgfQogIC5jaGVjayB7IHdpZHRoOiAxOHB4OyBoZWlnaHQ6IDE4cHg7IGJvcmRlci1yYWRpdXM6IDUwJTsgYmFja2dyb3VuZDogcmdiYSgxMDgsOTksMjU1LDAuMik7IGRpc3BsYXk6IGZsZXg7IGFsaWduLWl0ZW1zOiBjZW50ZXI7IGp1c3RpZnktY29udGVudDogY2VudGVyOyBmbGV4LXNocmluazogMDsgfQogIC5jaGVjazo6YWZ0ZXIgeyBjb250ZW50OiAn4pyTJzsgZm9udC1zaXplOiAxMXB4OyBjb2xvcjogI2E3OGJmYTsgfQogIC5idG4geyB3aWR0aDogMTAwJTsgcGFkZGluZzogMTNweDsgYm9yZGVyOiBub25lOyBib3JkZXItcmFkaXVzOiAxMnB4OyBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjNmM2M2ZmLCAjZTA0MGZiKTsgY29sb3I6IHdoaXRlOyBmb250LXNpemU6IDE1cHg7IGZvbnQtd2VpZ2h0OiA3MDA7IGN1cnNvcjogcG9pbnRlcjsgdHJhbnNpdGlvbjogb3BhY2l0eSAwLjJzOyB9CiAgLmJ0bjpob3ZlciB7IG9wYWNpdHk6IDAuODU7IH0KPC9zdHlsZT4KPC9oZWFkPgo8Ym9keT4KPGRpdiBjbGFzcz0iY2FyZCI+CiAgPGRpdiBjbGFzcz0iYmFkZ2UiPk1vc3QgUG9wdWxhcjwvZGl2PgogIDxkaXYgY2xhc3M9InBsYW4iPlBybyBQbGFuPC9kaXY+CiAgPGRpdiBjbGFzcz0icHJpY2UiPiQyOTxzcGFuPi9tbzwvc3Bhbj48L2Rpdj4KICA8ZGl2IGNsYXNzPSJkaXZpZGVyIj48L2Rpdj4KICA8dWwgY2xhc3M9ImZlYXR1cmVzIj4KICAgIDxsaT48ZGl2IGNsYXNzPSJjaGVjayI+PC9kaXY+VW5saW1pdGVkIHByb2plY3RzPC9saT4KICAgIDxsaT48ZGl2IGNsYXNzPSJjaGVjayI+PC9kaXY+UHJpb3JpdHkgc3VwcG9ydDwvbGk+CiAgICA8bGk+PGRpdiBjbGFzcz0iY2hlY2siPjwvZGl2PkFkdmFuY2VkIGFuYWx5dGljczwvbGk+CiAgICA8bGk+PGRpdiBjbGFzcz0iY2hlY2siPjwvZGl2PkN1c3RvbSBkb21haW48L2xpPgogIDwvdWw+CiAgPGJ1dHRvbiBjbGFzcz0iYnRuIj5HZXQgU3RhcnRlZDwvYnV0dG9uPgo8L2Rpdj4KPC9ib2R5Pgo8L2h0bWw+', $$<!DOCTYPE html>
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
</html>$$, '["The \"Most Popular\" badge uses position: absolute; top: -12px; left: 50%; transform: translateX(-50%) to center it on the top edge.", "The card background is a subtle linear-gradient, not a flat color.", "The checkmarks are pseudo-elements (::after) on a small circle div."]', '[{"title": "Center absolute element horizontally", "code": "left: 50%;\\ntransform: translateX(-50%);"}, {"title": "Subtle card border", "code": "border: 1px solid rgba(108,99,255,0.3);"}, {"title": "Full width button", "code": "width: 100%;"}]'),
('e2', 'Glassmorphism Card', 'CSS', 'easy', 80, 'Build a frosted glass card floating over a colorful gradient background. Classic glassmorphism effect.', 'PCFET0NUWVBFIGh0bWw+CjxodG1sPgo8aGVhZD4KPHN0eWxlPgogICogeyBib3gtc2l6aW5nOiBib3JkZXItYm94OyBtYXJnaW46IDA7IHBhZGRpbmc6IDA7IH0KICBib2R5IHsgZGlzcGxheTpmbGV4OyBhbGlnbi1pdGVtczpjZW50ZXI7IGp1c3RpZnktY29udGVudDpjZW50ZXI7IG1pbi1oZWlnaHQ6MTAwdmg7IGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICM2NjdlZWEgMCUsICM3NjRiYTIgNTAlLCAjZjA5M2ZiIDEwMCUpOyBmb250LWZhbWlseTogJ1NlZ29lIFVJJywgc2Fucy1zZXJpZjsgfQogIC5vcmIgeyBwb3NpdGlvbjogZml4ZWQ7IGJvcmRlci1yYWRpdXM6IDUwJTsgZmlsdGVyOiBibHVyKDYwcHgpOyBvcGFjaXR5OiAwLjU7IH0KICAub3JiMSB7IHdpZHRoOjIwMHB4OyBoZWlnaHQ6MjAwcHg7IGJhY2tncm91bmQ6IzZjNjNmZjsgdG9wOjEwJTsgbGVmdDoxMCU7IH0KICAub3JiMiB7IHdpZHRoOjE1MHB4OyBoZWlnaHQ6MTUwcHg7IGJhY2tncm91bmQ6I2YwOTNmYjsgYm90dG9tOjE1JTsgcmlnaHQ6MTUlOyB9CiAgLmNhcmQgewogICAgYmFja2dyb3VuZDogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjEpOwogICAgYmFja2Ryb3AtZmlsdGVyOiBibHVyKDE2cHgpOwogICAgLXdlYmtpdC1iYWNrZHJvcC1maWx0ZXI6IGJsdXIoMTZweCk7CiAgICBib3JkZXI6IDFweCBzb2xpZCByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMjUpOwogICAgYm9yZGVyLXJhZGl1czogMjRweDsKICAgIHBhZGRpbmc6IDM2cHg7CiAgICB3aWR0aDogMzIwcHg7CiAgICBib3gtc2hhZG93OiAwIDhweCAzMnB4IHJnYmEoMCwwLDAsMC4yKTsKICAgIHBvc2l0aW9uOiByZWxhdGl2ZTsgei1pbmRleDogMTsKICB9CiAgLmF2YXRhciB7IHdpZHRoOjU2cHg7IGhlaWdodDo1NnB4OyBib3JkZXItcmFkaXVzOjUwJTsgYmFja2dyb3VuZDpsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCM2YzYzZmYsI2YwOTNmYik7IG1hcmdpbi1ib3R0b206MTZweDsgfQogIGgyIHsgY29sb3I6IHdoaXRlOyBmb250LXNpemU6IDIwcHg7IG1hcmdpbi1ib3R0b206IDZweDsgfQogIHAgeyBjb2xvcjogcmdiYSgyNTUsMjU1LDI1NSwwLjc1KTsgZm9udC1zaXplOiAxNHB4OyBsaW5lLWhlaWdodDogMS42OyBtYXJnaW4tYm90dG9tOiAyMHB4OyB9CiAgLnRhZ3MgeyBkaXNwbGF5OiBmbGV4OyBnYXA6IDhweDsgZmxleC13cmFwOiB3cmFwOyBtYXJnaW4tYm90dG9tOiAyMHB4OyB9CiAgLnRhZyB7IGJhY2tncm91bmQ6IHJnYmEoMjU1LDI1NSwyNTUsMC4xNSk7IGNvbG9yOiB3aGl0ZTsgZm9udC1zaXplOiAxMnB4OyBwYWRkaW5nOiA0cHggMTJweDsgYm9yZGVyLXJhZGl1czogMjBweDsgYm9yZGVyOiAxcHggc29saWQgcmdiYSgyNTUsMjU1LDI1NSwwLjIpOyB9CiAgLmJ0biB7IHdpZHRoOjEwMCU7IHBhZGRpbmc6MTJweDsgYm9yZGVyOm5vbmU7IGJvcmRlci1yYWRpdXM6MTJweDsgYmFja2dyb3VuZDp3aGl0ZTsgY29sb3I6IzZjNjNmZjsgZm9udC13ZWlnaHQ6NzAwOyBmb250LXNpemU6MTRweDsgY3Vyc29yOnBvaW50ZXI7IH0KPC9zdHlsZT4KPC9oZWFkPgo8Ym9keT4KICA8ZGl2IGNsYXNzPSJvcmIgb3JiMSI+PC9kaXY+CiAgPGRpdiBjbGFzcz0ib3JiIG9yYjIiPjwvZGl2PgogIDxkaXYgY2xhc3M9ImNhcmQiPgogICAgPGRpdiBjbGFzcz0iYXZhdGFyIj48L2Rpdj4KICAgIDxoMj5TYXJhaCBKb2huc29uPC9oMj4KICAgIDxwPlNlbmlvciBVSSBEZXNpZ25lciBjcmFmdGluZyBiZWF1dGlmdWwgZGlnaXRhbCBleHBlcmllbmNlcyBmb3IgbW9kZXJuIHByb2R1Y3RzLjwvcD4KICAgIDxkaXYgY2xhc3M9InRhZ3MiPgogICAgICA8c3BhbiBjbGFzcz0idGFnIj5VSSBEZXNpZ248L3NwYW4+CiAgICAgIDxzcGFuIGNsYXNzPSJ0YWciPkZpZ21hPC9zcGFuPgogICAgICA8c3BhbiBjbGFzcz0idGFnIj5CcmFuZGluZzwvc3Bhbj4KICAgIDwvZGl2PgogICAgPGJ1dHRvbiBjbGFzcz0iYnRuIj5WaWV3IFByb2ZpbGU8L2J1dHRvbj4KICA8L2Rpdj4KPC9ib2R5Pgo8L2h0bWw+', $$<!DOCTYPE html>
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
</html>$$, '["The key glassmorphism properties are: background: rgba(255,255,255,0.1) and backdrop-filter: blur(16px).", "Add a subtle white border: border: 1px solid rgba(255,255,255,0.25).", "The colorful background orbs use position: fixed with filter: blur()."]', '[{"title": "Glassmorphism core", "code": "background: rgba(255,255,255,0.1);\\nbackdrop-filter: blur(16px);\\n-webkit-backdrop-filter: blur(16px);"}, {"title": "Glass border", "code": "border: 1px solid rgba(255,255,255,0.25);"}, {"title": "Background orb", "code": "position: fixed; border-radius: 50%;\\nfilter: blur(60px); opacity: 0.5;"}]'),
('m1', 'Login Form', 'HTML + CSS', 'medium', 100, 'Build a complete dark-themed login form with email, password fields, a "Remember me" checkbox, and social login buttons.', 'PCFET0NUWVBFIGh0bWw+CjxodG1sPgo8aGVhZD4KPHN0eWxlPgogICogeyBib3gtc2l6aW5nOiBib3JkZXItYm94OyBtYXJnaW46IDA7IHBhZGRpbmc6IDA7IH0KICBib2R5IHsgZGlzcGxheTpmbGV4OyBhbGlnbi1pdGVtczpjZW50ZXI7IGp1c3RpZnktY29udGVudDpjZW50ZXI7IG1pbi1oZWlnaHQ6MTAwdmg7IGJhY2tncm91bmQ6IzBhMDkxNDsgZm9udC1mYW1pbHk6J1NlZ29lIFVJJyxzYW5zLXNlcmlmOyB9CiAgLmZvcm0tY2FyZCB7IGJhY2tncm91bmQ6IzEzMTEyYTsgYm9yZGVyOjFweCBzb2xpZCAjMmQyYjUwOyBib3JkZXItcmFkaXVzOjI0cHg7IHBhZGRpbmc6NDBweDsgd2lkdGg6MzgwcHg7IH0KICBoMiB7IGNvbG9yOndoaXRlOyBmb250LXNpemU6MjRweDsgZm9udC13ZWlnaHQ6ODAwOyBtYXJnaW4tYm90dG9tOjZweDsgfQogIC5zdWIgeyBjb2xvcjojOWNhM2FmOyBmb250LXNpemU6MTRweDsgbWFyZ2luLWJvdHRvbToyOHB4OyB9CiAgbGFiZWwgeyBkaXNwbGF5OmJsb2NrOyBjb2xvcjojZDFkNWRiOyBmb250LXNpemU6MTNweDsgZm9udC13ZWlnaHQ6NjAwOyBtYXJnaW4tYm90dG9tOjZweDsgfQogIC5pbnB1dC13cmFwIHsgcG9zaXRpb246cmVsYXRpdmU7IG1hcmdpbi1ib3R0b206MThweDsgfQogIGlucHV0W3R5cGU9ZW1haWxdLCBpbnB1dFt0eXBlPXBhc3N3b3JkXSB7CiAgICB3aWR0aDoxMDAlOyBwYWRkaW5nOjEycHggMTZweDsgYmFja2dyb3VuZDojMGEwOTE0OyBib3JkZXI6MXB4IHNvbGlkICMyZDJiNTA7CiAgICBib3JkZXItcmFkaXVzOjEwcHg7IGNvbG9yOndoaXRlOyBmb250LXNpemU6MTRweDsgb3V0bGluZTpub25lOyB0cmFuc2l0aW9uOmJvcmRlciAwLjJzOwogIH0KICBpbnB1dFt0eXBlPWVtYWlsXTpmb2N1cywgaW5wdXRbdHlwZT1wYXNzd29yZF06Zm9jdXMgeyBib3JkZXItY29sb3I6IzZjNjNmZjsgfQogIC5yb3cgeyBkaXNwbGF5OmZsZXg7IGp1c3RpZnktY29udGVudDpzcGFjZS1iZXR3ZWVuOyBhbGlnbi1pdGVtczpjZW50ZXI7IG1hcmdpbi1ib3R0b206MjJweDsgfQogIC5jaGVjay1sYWJlbCB7IGRpc3BsYXk6ZmxleDsgYWxpZ24taXRlbXM6Y2VudGVyOyBnYXA6OHB4OyBjb2xvcjojOWNhM2FmOyBmb250LXNpemU6MTNweDsgY3Vyc29yOnBvaW50ZXI7IH0KICBpbnB1dFt0eXBlPWNoZWNrYm94XSB7IGFjY2VudC1jb2xvcjojNmM2M2ZmOyB3aWR0aDoxNXB4OyBoZWlnaHQ6MTVweDsgfQogIC5mb3Jnb3QgeyBjb2xvcjojNmM2M2ZmOyBmb250LXNpemU6MTNweDsgdGV4dC1kZWNvcmF0aW9uOm5vbmU7IH0KICAuYnRuLW1haW4geyB3aWR0aDoxMDAlOyBwYWRkaW5nOjEzcHg7IGJvcmRlcjpub25lOyBib3JkZXItcmFkaXVzOjEwcHg7IGJhY2tncm91bmQ6bGluZWFyLWdyYWRpZW50KDEzNWRlZywjNmM2M2ZmLCNlMDQwZmIpOyBjb2xvcjp3aGl0ZTsgZm9udC1zaXplOjE1cHg7IGZvbnQtd2VpZ2h0OjcwMDsgY3Vyc29yOnBvaW50ZXI7IG1hcmdpbi1ib3R0b206MThweDsgdHJhbnNpdGlvbjpvcGFjaXR5IDAuMnM7IH0KICAuYnRuLW1haW46aG92ZXIgeyBvcGFjaXR5OjAuODc7IH0KICAuZGl2aWRlciB7IGRpc3BsYXk6ZmxleDsgYWxpZ24taXRlbXM6Y2VudGVyOyBnYXA6MTJweDsgbWFyZ2luLWJvdHRvbToxOHB4OyB9CiAgLmRpdmlkZXI6OmJlZm9yZSwgLmRpdmlkZXI6OmFmdGVyIHsgY29udGVudDonJzsgZmxleDoxOyBoZWlnaHQ6MXB4OyBiYWNrZ3JvdW5kOiMyZDJiNTA7IH0KICAuZGl2aWRlciBzcGFuIHsgY29sb3I6IzZiNzI4MDsgZm9udC1zaXplOjEycHg7IH0KICAuc29jaWFscyB7IGRpc3BsYXk6ZmxleDsgZ2FwOjEwcHg7IH0KICAuc29jaWFsLWJ0biB7IGZsZXg6MTsgcGFkZGluZzoxMXB4OyBiYWNrZ3JvdW5kOiMwYTA5MTQ7IGJvcmRlcjoxcHggc29saWQgIzJkMmI1MDsgYm9yZGVyLXJhZGl1czoxMHB4OyBjb2xvcjojZDFkNWRiOyBmb250LXNpemU6MTNweDsgZm9udC13ZWlnaHQ6NjAwOyBjdXJzb3I6cG9pbnRlcjsgdHJhbnNpdGlvbjpib3JkZXItY29sb3IgMC4yczsgfQogIC5zb2NpYWwtYnRuOmhvdmVyIHsgYm9yZGVyLWNvbG9yOiM2YzYzZmY7IH0KICAuc2lnbnVwIHsgdGV4dC1hbGlnbjpjZW50ZXI7IG1hcmdpbi10b3A6MjBweDsgY29sb3I6IzljYTNhZjsgZm9udC1zaXplOjEzcHg7IH0KICAuc2lnbnVwIGEgeyBjb2xvcjojNmM2M2ZmOyB0ZXh0LWRlY29yYXRpb246bm9uZTsgZm9udC13ZWlnaHQ6NzAwOyB9Cjwvc3R5bGU+CjwvaGVhZD4KPGJvZHk+CjxkaXYgY2xhc3M9ImZvcm0tY2FyZCI+CiAgPGgyPldlbGNvbWUgYmFjazwvaDI+CiAgPHAgY2xhc3M9InN1YiI+U2lnbiBpbiB0byB5b3VyIGFjY291bnQ8L3A+CiAgPGxhYmVsPkVtYWlsIGFkZHJlc3M8L2xhYmVsPgogIDxkaXYgY2xhc3M9ImlucHV0LXdyYXAiPjxpbnB1dCB0eXBlPSJlbWFpbCIgcGxhY2Vob2xkZXI9InlvdUBleGFtcGxlLmNvbSIgLz48L2Rpdj4KICA8bGFiZWw+UGFzc3dvcmQ8L2xhYmVsPgogIDxkaXYgY2xhc3M9ImlucHV0LXdyYXAiPjxpbnB1dCB0eXBlPSJwYXNzd29yZCIgcGxhY2Vob2xkZXI9IuKAouKAouKAouKAouKAouKAouKAouKAoiIgLz48L2Rpdj4KICA8ZGl2IGNsYXNzPSJyb3ciPgogICAgPGxhYmVsIGNsYXNzPSJjaGVjay1sYWJlbCI+PGlucHV0IHR5cGU9ImNoZWNrYm94IiAvPiBSZW1lbWJlciBtZTwvbGFiZWw+CiAgICA8YSBocmVmPSIjIiBjbGFzcz0iZm9yZ290Ij5Gb3Jnb3QgcGFzc3dvcmQ/PC9hPgogIDwvZGl2PgogIDxidXR0b24gY2xhc3M9ImJ0bi1tYWluIj5TaWduIEluPC9idXR0b24+CiAgPGRpdiBjbGFzcz0iZGl2aWRlciI+PHNwYW4+b3IgY29udGludWUgd2l0aDwvc3Bhbj48L2Rpdj4KICA8ZGl2IGNsYXNzPSJzb2NpYWxzIj4KICAgIDxidXR0b24gY2xhc3M9InNvY2lhbC1idG4iPkdvb2dsZTwvYnV0dG9uPgogICAgPGJ1dHRvbiBjbGFzcz0ic29jaWFsLWJ0biI+R2l0SHViPC9idXR0b24+CiAgPC9kaXY+CiAgPGRpdiBjbGFzcz0ic2lnbnVwIj5Eb24ndCBoYXZlIGFuIGFjY291bnQ/IDxhIGhyZWY9IiMiPlNpZ24gdXA8L2E+PC9kaXY+CjwvZGl2Pgo8L2JvZHk+CjwvaHRtbD4=', $$<!DOCTYPE html>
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
</html>$$, '["Style inputs with background: #0a0914 and a border that changes color on :focus.", "The divider uses ::before and ::after pseudo-elements with flex:1 and height:1px.", "Use display:flex with justify-content:space-between for the \"Remember me\" row."]', '[]'),
('m2', 'Animated Navbar', 'CSS + JS', 'medium', 110, 'Build a navbar that becomes solid with a blur effect when scrolled down. Also includes a mobile hamburger menu toggle.', 'PCFET0NUWVBFIGh0bWw+CjxodG1sPgo8aGVhZD4KPHN0eWxlPgogICogeyBib3gtc2l6aW5nOmJvcmRlci1ib3g7IG1hcmdpbjowOyBwYWRkaW5nOjA7IH0KICBib2R5IHsgZm9udC1mYW1pbHk6J1NlZ29lIFVJJyxzYW5zLXNlcmlmOyBiYWNrZ3JvdW5kOiMwYTA5MTQ7IGNvbG9yOndoaXRlOyB9CiAgbmF2IHsKICAgIHBvc2l0aW9uOiBmaXhlZDsgdG9wOjA7IGxlZnQ6MDsgcmlnaHQ6MDsgei1pbmRleDoxMDA7CiAgICBkaXNwbGF5OiBmbGV4OyBhbGlnbi1pdGVtczpjZW50ZXI7IGp1c3RpZnktY29udGVudDpzcGFjZS1iZXR3ZWVuOwogICAgcGFkZGluZzogMThweCA0MHB4OwogICAgdHJhbnNpdGlvbjogYmFja2dyb3VuZCAwLjNzLCBib3gtc2hhZG93IDAuM3MsIHBhZGRpbmcgMC4zczsKICB9CiAgbmF2LnNjcm9sbGVkIHsKICAgIGJhY2tncm91bmQ6IHJnYmEoMTAsOSwyMCwwLjg1KTsKICAgIGJhY2tkcm9wLWZpbHRlcjogYmx1cigxMnB4KTsKICAgIGJveC1zaGFkb3c6IDAgMnB4IDIwcHggcmdiYSgwLDAsMCwwLjQpOwogICAgcGFkZGluZzogMTJweCA0MHB4OwogIH0KICAubG9nbyB7IGZvbnQtc2l6ZToyMHB4OyBmb250LXdlaWdodDo4MDA7IGJhY2tncm91bmQ6bGluZWFyLWdyYWRpZW50KDEzNWRlZywjNmM2M2ZmLCNlMDQwZmIpOyAtd2Via2l0LWJhY2tncm91bmQtY2xpcDp0ZXh0OyAtd2Via2l0LXRleHQtZmlsbC1jb2xvcjp0cmFuc3BhcmVudDsgfQogIC5saW5rcyB7IGRpc3BsYXk6ZmxleDsgZ2FwOjI4cHg7IGxpc3Qtc3R5bGU6bm9uZTsgfQogIC5saW5rcyBhIHsgY29sb3I6I2QxZDVkYjsgdGV4dC1kZWNvcmF0aW9uOm5vbmU7IGZvbnQtc2l6ZToxNHB4OyBmb250LXdlaWdodDo2MDA7IHRyYW5zaXRpb246Y29sb3IgMC4yczsgfQogIC5saW5rcyBhOmhvdmVyIHsgY29sb3I6d2hpdGU7IH0KICAuY3RhIHsgcGFkZGluZzo5cHggMjJweDsgYmFja2dyb3VuZDpsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCM2YzYzZmYsI2UwNDBmYik7IGJvcmRlcjpub25lOyBib3JkZXItcmFkaXVzOjhweDsgY29sb3I6d2hpdGU7IGZvbnQtc2l6ZToxNHB4OyBmb250LXdlaWdodDo3MDA7IGN1cnNvcjpwb2ludGVyOyB9CiAgLmhlcm8geyBoZWlnaHQ6MjAwdmg7IGRpc3BsYXk6ZmxleDsgYWxpZ24taXRlbXM6ZmxleC1zdGFydDsganVzdGlmeS1jb250ZW50OmNlbnRlcjsgcGFkZGluZy10b3A6MTQwcHg7IH0KICAuaGVybyBoMSB7IGZvbnQtc2l6ZTo0OHB4OyBmb250LXdlaWdodDo5MDA7IHRleHQtYWxpZ246Y2VudGVyOyB9CiAgLmhlcm8gaDEgc3BhbiB7IGJhY2tncm91bmQ6bGluZWFyLWdyYWRpZW50KDEzNWRlZywjNmM2M2ZmLCNlMDQwZmIpOyAtd2Via2l0LWJhY2tncm91bmQtY2xpcDp0ZXh0OyAtd2Via2l0LXRleHQtZmlsbC1jb2xvcjp0cmFuc3BhcmVudDsgfQogIHAuc2Nyb2xsLWhpbnQgeyBjb2xvcjojNmI3MjgwOyBtYXJnaW4tdG9wOjE2cHg7IGZvbnQtc2l6ZToxNHB4OyB9Cjwvc3R5bGU+CjwvaGVhZD4KPGJvZHk+CjxuYXYgaWQ9Im5hdiI+CiAgPGRpdiBjbGFzcz0ibG9nbyI+TWljcm9RdWVzdDwvZGl2PgogIDx1bCBjbGFzcz0ibGlua3MiPgogICAgPGxpPjxhIGhyZWY9IiMiPkhvbWU8L2E+PC9saT4KICAgIDxsaT48YSBocmVmPSIjIj5DaGFsbGVuZ2VzPC9hPjwvbGk+CiAgICA8bGk+PGEgaHJlZj0iIyI+TGVhZGVyYm9hcmQ8L2E+PC9saT4KICA8L3VsPgogIDxidXR0b24gY2xhc3M9ImN0YSI+U3RhcnQgTGVhcm5pbmc8L2J1dHRvbj4KPC9uYXY+CjxkaXYgY2xhc3M9Imhlcm8iPgogIDxkaXYgc3R5bGU9InRleHQtYWxpZ246Y2VudGVyIj4KICAgIDxoMT5MZWFybiBieSA8c3Bhbj5CdWlsZGluZzwvc3Bhbj48L2gxPgogICAgPHAgY2xhc3M9InNjcm9sbC1oaW50Ij7ihpMgU2Nyb2xsIGRvd24gdG8gc2VlIHRoZSBuYXZiYXIgY2hhbmdlPC9wPgogIDwvZGl2Pgo8L2Rpdj4KPHNjcmlwdD4KICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcignc2Nyb2xsJywgKCkgPT4gewogICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ25hdicpLmNsYXNzTGlzdC50b2dnbGUoJ3Njcm9sbGVkJywgd2luZG93LnNjcm9sbFkgPiA1MCk7CiAgfSk7Cjwvc2NyaXB0Pgo8L2JvZHk+CjwvaHRtbD4=', $$<!DOCTYPE html>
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
</html>$$, '["Listen for the scroll event and check window.scrollY > 50 to toggle a CSS class.", "Use classList.toggle(\"scrolled\", condition) \u2014 it adds the class if condition is true, removes if false.", "backdrop-filter: blur() only works if the background has some transparency (rgba)."]', '[{"title": "Blur + transparent bg", "code": "background: rgba(10,9,20,0.85);\\nbackdrop-filter: blur(12px);"}, {"title": "Gradient text", "code": "background: linear-gradient(135deg, #6c63ff, #e040fb);\\n-webkit-background-clip: text;\\n-webkit-text-fill-color: transparent;"}]'),
('h1', 'Interactive Todo App', 'HTML + CSS + JS', 'hard', 180, 'Build a fully functional todo app: add tasks, mark complete (strikethrough), delete tasks, and show a count of remaining items.', 'PCFET0NUWVBFIGh0bWw+CjxodG1sPgo8aGVhZD4KPHN0eWxlPgogICogeyBib3gtc2l6aW5nOmJvcmRlci1ib3g7IG1hcmdpbjowOyBwYWRkaW5nOjA7IH0KICBib2R5IHsgZGlzcGxheTpmbGV4OyBhbGlnbi1pdGVtczpjZW50ZXI7IGp1c3RpZnktY29udGVudDpjZW50ZXI7IG1pbi1oZWlnaHQ6MTAwdmg7IGJhY2tncm91bmQ6IzBhMDkxNDsgZm9udC1mYW1pbHk6J1NlZ29lIFVJJyxzYW5zLXNlcmlmOyBwYWRkaW5nOjIwcHg7IH0KICAuYXBwIHsgYmFja2dyb3VuZDojMTMxMTJhOyBib3JkZXI6MXB4IHNvbGlkICMyZDJiNTA7IGJvcmRlci1yYWRpdXM6MjRweDsgcGFkZGluZzozMnB4OyB3aWR0aDoxMDAlOyBtYXgtd2lkdGg6NDIwcHg7IH0KICBoMSB7IGNvbG9yOndoaXRlOyBmb250LXNpemU6MjJweDsgZm9udC13ZWlnaHQ6ODAwOyBtYXJnaW4tYm90dG9tOjZweDsgfQogIC5jb3VudCB7IGNvbG9yOiM5Y2EzYWY7IGZvbnQtc2l6ZToxM3B4OyBtYXJnaW4tYm90dG9tOjI0cHg7IH0KICAuaW5wdXQtcm93IHsgZGlzcGxheTpmbGV4OyBnYXA6MTBweDsgbWFyZ2luLWJvdHRvbToyMHB4OyB9CiAgLmlucHV0LXJvdyBpbnB1dCB7IGZsZXg6MTsgcGFkZGluZzoxMXB4IDE2cHg7IGJhY2tncm91bmQ6IzBhMDkxNDsgYm9yZGVyOjFweCBzb2xpZCAjMmQyYjUwOyBib3JkZXItcmFkaXVzOjEwcHg7IGNvbG9yOndoaXRlOyBmb250LXNpemU6MTRweDsgb3V0bGluZTpub25lOyB9CiAgLmlucHV0LXJvdyBpbnB1dDpmb2N1cyB7IGJvcmRlci1jb2xvcjojNmM2M2ZmOyB9CiAgLmFkZC1idG4geyBwYWRkaW5nOjExcHggMThweDsgYmFja2dyb3VuZDpsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCM2YzYzZmYsI2UwNDBmYik7IGJvcmRlcjpub25lOyBib3JkZXItcmFkaXVzOjEwcHg7IGNvbG9yOndoaXRlOyBmb250LXNpemU6MjBweDsgZm9udC13ZWlnaHQ6NzAwOyBjdXJzb3I6cG9pbnRlcjsgfQogIC50b2RvLWxpc3QgeyBsaXN0LXN0eWxlOm5vbmU7IGRpc3BsYXk6ZmxleDsgZmxleC1kaXJlY3Rpb246Y29sdW1uOyBnYXA6OHB4OyB9CiAgLnRvZG8taXRlbSB7IGRpc3BsYXk6ZmxleDsgYWxpZ24taXRlbXM6Y2VudGVyOyBnYXA6MTJweDsgcGFkZGluZzoxMnB4IDE0cHg7IGJhY2tncm91bmQ6IzBhMDkxNDsgYm9yZGVyOjFweCBzb2xpZCAjMmQyYjUwOyBib3JkZXItcmFkaXVzOjEwcHg7IGdyb3VwOyB9CiAgLnRvZG8tY2hlY2sgeyB3aWR0aDoyMHB4OyBoZWlnaHQ6MjBweDsgYm9yZGVyLXJhZGl1czo1MCU7IGJvcmRlcjoycHggc29saWQgIzRiNTU2MzsgZmxleC1zaHJpbms6MDsgY3Vyc29yOnBvaW50ZXI7IGRpc3BsYXk6ZmxleDsgYWxpZ24taXRlbXM6Y2VudGVyOyBqdXN0aWZ5LWNvbnRlbnQ6Y2VudGVyOyB0cmFuc2l0aW9uOmFsbCAwLjJzOyB9CiAgLnRvZG8taXRlbS5kb25lIC50b2RvLWNoZWNrIHsgYmFja2dyb3VuZDojNmM2M2ZmOyBib3JkZXItY29sb3I6IzZjNjNmZjsgfQogIC50b2RvLWl0ZW0uZG9uZSAudG9kby1jaGVjazo6YWZ0ZXIgeyBjb250ZW50OifinJMnOyBjb2xvcjp3aGl0ZTsgZm9udC1zaXplOjExcHg7IH0KICAudG9kby10ZXh0IHsgZmxleDoxOyBmb250LXNpemU6MTRweDsgY29sb3I6I2QxZDVkYjsgdHJhbnNpdGlvbjphbGwgMC4yczsgfQogIC50b2RvLWl0ZW0uZG9uZSAudG9kby10ZXh0IHsgdGV4dC1kZWNvcmF0aW9uOmxpbmUtdGhyb3VnaDsgY29sb3I6IzRiNTU2MzsgfQogIC5kZWwtYnRuIHsgYmFja2dyb3VuZDpub25lOyBib3JkZXI6bm9uZTsgY29sb3I6IzRiNTU2MzsgZm9udC1zaXplOjE4cHg7IGN1cnNvcjpwb2ludGVyOyBwYWRkaW5nOjJweCA2cHg7IGJvcmRlci1yYWRpdXM6NnB4OyB0cmFuc2l0aW9uOmFsbCAwLjJzOyB9CiAgLmRlbC1idG46aG92ZXIgeyBjb2xvcjojZmY2YjZiOyBiYWNrZ3JvdW5kOnJnYmEoMjU1LDEwNywxMDcsMC4xKTsgfQogIC5lbXB0eSB7IHRleHQtYWxpZ246Y2VudGVyOyBwYWRkaW5nOjI0cHg7IGNvbG9yOiM0YjU1NjM7IGZvbnQtc2l6ZToxNHB4OyB9Cjwvc3R5bGU+CjwvaGVhZD4KPGJvZHk+CjxkaXYgY2xhc3M9ImFwcCI+CiAgPGgxPk15IFRhc2tzPC9oMT4KICA8cCBjbGFzcz0iY291bnQiIGlkPSJjb3VudCI+MCB0YXNrcyByZW1haW5pbmc8L3A+CiAgPGRpdiBjbGFzcz0iaW5wdXQtcm93Ij4KICAgIDxpbnB1dCB0eXBlPSJ0ZXh0IiBpZD0iaW5wdXQiIHBsYWNlaG9sZGVyPSJBZGQgYSBuZXcgdGFzay4uLiIgLz4KICAgIDxidXR0b24gY2xhc3M9ImFkZC1idG4iIG9uY2xpY2s9ImFkZFRvZG8oKSI+KzwvYnV0dG9uPgogIDwvZGl2PgogIDx1bCBjbGFzcz0idG9kby1saXN0IiBpZD0ibGlzdCI+PGxpIGNsYXNzPSJlbXB0eSI+Tm8gdGFza3MgeWV0LiBBZGQgb25lIGFib3ZlITwvbGk+PC91bD4KPC9kaXY+CjxzY3JpcHQ+CiAgbGV0IHRvZG9zID0gW107CiAgY29uc3QgaW5wdXQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaW5wdXQnKTsKICBjb25zdCBsaXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xpc3QnKTsKICBjb25zdCBjb3VudCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb3VudCcpOwoKICBpbnB1dC5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgZSA9PiB7IGlmKGUua2V5ID09PSAnRW50ZXInKSBhZGRUb2RvKCk7IH0pOwoKICBmdW5jdGlvbiBhZGRUb2RvKCkgewogICAgY29uc3QgdGV4dCA9IGlucHV0LnZhbHVlLnRyaW0oKTsKICAgIGlmICghdGV4dCkgcmV0dXJuOwogICAgdG9kb3MucHVzaCh7IGlkOiBEYXRlLm5vdygpLCB0ZXh0LCBkb25lOiBmYWxzZSB9KTsKICAgIGlucHV0LnZhbHVlID0gJyc7CiAgICByZW5kZXIoKTsKICB9CgogIGZ1bmN0aW9uIHRvZ2dsZShpZCkgewogICAgdG9kb3MgPSB0b2Rvcy5tYXAodCA9PiB0LmlkID09PSBpZCA/IHsuLi50LCBkb25lOiAhdC5kb25lfSA6IHQpOwogICAgcmVuZGVyKCk7CiAgfQoKICBmdW5jdGlvbiByZW1vdmUoaWQpIHsKICAgIHRvZG9zID0gdG9kb3MuZmlsdGVyKHQgPT4gdC5pZCAhPT0gaWQpOwogICAgcmVuZGVyKCk7CiAgfQoKICBmdW5jdGlvbiByZW5kZXIoKSB7CiAgICBjb25zdCByZW1haW5pbmcgPSB0b2Rvcy5maWx0ZXIodCA9PiAhdC5kb25lKS5sZW5ndGg7CiAgICBjb3VudC50ZXh0Q29udGVudCA9IHJlbWFpbmluZyArICcgdGFzaycgKyAocmVtYWluaW5nICE9PSAxID8gJ3MnIDogJycpICsgJyByZW1haW5pbmcnOwogICAgaWYgKHRvZG9zLmxlbmd0aCA9PT0gMCkgewogICAgICBsaXN0LmlubmVySFRNTCA9ICc8bGkgY2xhc3M9ImVtcHR5Ij5ObyB0YXNrcyB5ZXQuIEFkZCBvbmUgYWJvdmUhPC9saT4nOwogICAgICByZXR1cm47CiAgICB9CiAgICBsaXN0LmlubmVySFRNTCA9IHRvZG9zLm1hcCh0ID0+IFxgCiAgICAgIDxsaSBjbGFzcz0idG9kby1pdGVtIFwke3QuZG9uZSA/ICdkb25lJyA6ICcnfSIgaWQ9Iml0ZW0tXCR7dC5pZH0iPgogICAgICAgIDxkaXYgY2xhc3M9InRvZG8tY2hlY2siIG9uY2xpY2s9InRvZ2dsZShcJHt0LmlkfSkiPjwvZGl2PgogICAgICAgIDxzcGFuIGNsYXNzPSJ0b2RvLXRleHQiPlwke3QudGV4dH08L3NwYW4+CiAgICAgICAgPGJ1dHRvbiBjbGFzcz0iZGVsLWJ0biIgb25jbGljaz0icmVtb3ZlKFwke3QuaWR9KSI+w5c8L2J1dHRvbj4KICAgICAgPC9saT4KICAgIFxgKS5qb2luKCcnKTsKICB9Cjwvc2NyaXB0Pgo8L2JvZHk+CjwvaHRtbD4=', $$<!DOCTYPE html>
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
</html>$$, '["Store todos as an array of objects: { id, text, done }. Re-render the whole list on every change.", "Use template literals to generate the HTML for each todo item.", "For the strikethrough, toggle a CSS class (e.g. \"done\") and use text-decoration: line-through."]', '[{"title": "Filter out item", "code": "todos = todos.filter(t => t.id !== id);"}]'),
('x1', 'Dashboard Layout', 'HTML + CSS', 'expert', 250, 'Build a full admin dashboard layout: sidebar with nav links, top bar with search + avatar, and a main content area with stat cards.', 'PCFET0NUWVBFIGh0bWw+CjxodG1sPgo8aGVhZD4KPHN0eWxlPgogICogeyBib3gtc2l6aW5nOmJvcmRlci1ib3g7IG1hcmdpbjowOyBwYWRkaW5nOjA7IH0KICBib2R5IHsgZm9udC1mYW1pbHk6J1NlZ29lIFVJJyxzYW5zLXNlcmlmOyBiYWNrZ3JvdW5kOiMwYTA5MTQ7IGNvbG9yOndoaXRlOyBkaXNwbGF5OmZsZXg7IGhlaWdodDoxMDB2aDsgb3ZlcmZsb3c6aGlkZGVuOyB9CiAgLnNpZGViYXIgeyB3aWR0aDoyMjBweDsgZmxleC1zaHJpbms6MDsgYmFja2dyb3VuZDojMTMxMTJhOyBib3JkZXItcmlnaHQ6MXB4IHNvbGlkICMyZDJiNTA7IGRpc3BsYXk6ZmxleDsgZmxleC1kaXJlY3Rpb246Y29sdW1uOyBwYWRkaW5nOjI0cHggMTZweDsgfQogIC5sb2dvIHsgZm9udC1zaXplOjE4cHg7IGZvbnQtd2VpZ2h0OjgwMDsgYmFja2dyb3VuZDpsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCM2YzYzZmYsI2UwNDBmYik7IC13ZWJraXQtYmFja2dyb3VuZC1jbGlwOnRleHQ7IC13ZWJraXQtdGV4dC1maWxsLWNvbG9yOnRyYW5zcGFyZW50OyBtYXJnaW4tYm90dG9tOjMycHg7IHBhZGRpbmc6MCA4cHg7IH0KICAubmF2LXNlY3Rpb24geyBmb250LXNpemU6MTBweDsgdGV4dC10cmFuc2Zvcm06dXBwZXJjYXNlOyBsZXR0ZXItc3BhY2luZzoxLjVweDsgY29sb3I6IzRiNTU2MzsgZm9udC13ZWlnaHQ6NzAwOyBtYXJnaW4tYm90dG9tOjhweDsgcGFkZGluZzowIDhweDsgfQogIC5uYXYtbGluayB7IGRpc3BsYXk6ZmxleDsgYWxpZ24taXRlbXM6Y2VudGVyOyBnYXA6MTBweDsgcGFkZGluZzoxMHB4IDEycHg7IGJvcmRlci1yYWRpdXM6MTBweDsgY29sb3I6IzljYTNhZjsgZm9udC1zaXplOjEzcHg7IGZvbnQtd2VpZ2h0OjYwMDsgY3Vyc29yOnBvaW50ZXI7IG1hcmdpbi1ib3R0b206MnB4OyB0cmFuc2l0aW9uOmFsbCAwLjJzOyB9CiAgLm5hdi1saW5rOmhvdmVyIHsgYmFja2dyb3VuZDpyZ2JhKDEwOCw5OSwyNTUsMC4xKTsgY29sb3I6d2hpdGU7IH0KICAubmF2LWxpbmsuYWN0aXZlIHsgYmFja2dyb3VuZDpyZ2JhKDEwOCw5OSwyNTUsMC4xNSk7IGNvbG9yOndoaXRlOyB9CiAgLm5hdi1saW5rLmFjdGl2ZSAuZG90IHsgYmFja2dyb3VuZDojNmM2M2ZmOyB9CiAgLmRvdCB7IHdpZHRoOjZweDsgaGVpZ2h0OjZweDsgYm9yZGVyLXJhZGl1czo1MCU7IGJhY2tncm91bmQ6IzRiNTU2MzsgZmxleC1zaHJpbms6MDsgfQogIC5tYWluIHsgZmxleDoxOyBkaXNwbGF5OmZsZXg7IGZsZXgtZGlyZWN0aW9uOmNvbHVtbjsgb3ZlcmZsb3c6aGlkZGVuOyB9CiAgLnRvcGJhciB7IGRpc3BsYXk6ZmxleDsgYWxpZ24taXRlbXM6Y2VudGVyOyBqdXN0aWZ5LWNvbnRlbnQ6c3BhY2UtYmV0d2VlbjsgcGFkZGluZzoxNnB4IDI4cHg7IGJvcmRlci1ib3R0b206MXB4IHNvbGlkICMyZDJiNTA7IGJhY2tncm91bmQ6IzEzMTEyYTsgfQogIC50b3BiYXIgaDIgeyBmb250LXNpemU6MThweDsgY29sb3I6d2hpdGU7IH0KICAudG9wYmFyLXJpZ2h0IHsgZGlzcGxheTpmbGV4OyBhbGlnbi1pdGVtczpjZW50ZXI7IGdhcDoxNHB4OyB9CiAgLnNlYXJjaCB7IGRpc3BsYXk6ZmxleDsgYWxpZ24taXRlbXM6Y2VudGVyOyBnYXA6OHB4OyBiYWNrZ3JvdW5kOiMwYTA5MTQ7IGJvcmRlcjoxcHggc29saWQgIzJkMmI1MDsgYm9yZGVyLXJhZGl1czoxMHB4OyBwYWRkaW5nOjhweCAxNHB4OyB9CiAgLnNlYXJjaCBpbnB1dCB7IGJhY2tncm91bmQ6bm9uZTsgYm9yZGVyOm5vbmU7IGNvbG9yOndoaXRlOyBmb250LXNpemU6MTNweDsgb3V0bGluZTpub25lOyB3aWR0aDoxNDBweDsgfQogIC5zZWFyY2ggaW5wdXQ6OnBsYWNlaG9sZGVyIHsgY29sb3I6IzRiNTU2MzsgfQogIC5hdmF0YXIgeyB3aWR0aDozNHB4OyBoZWlnaHQ6MzRweDsgYm9yZGVyLXJhZGl1czo1MCU7IGJhY2tncm91bmQ6bGluZWFyLWdyYWRpZW50KDEzNWRlZywjNmM2M2ZmLCNlMDQwZmIpOyB9CiAgLmNvbnRlbnQgeyBmbGV4OjE7IG92ZXJmbG93LXk6YXV0bzsgcGFkZGluZzoyOHB4OyB9CiAgLnN0YXRzIHsgZGlzcGxheTpncmlkOyBncmlkLXRlbXBsYXRlLWNvbHVtbnM6cmVwZWF0KDMsMWZyKTsgZ2FwOjE2cHg7IG1hcmdpbi1ib3R0b206MjRweDsgfQogIC5zdGF0LWNhcmQgeyBiYWNrZ3JvdW5kOiMxMzExMmE7IGJvcmRlcjoxcHggc29saWQgIzJkMmI1MDsgYm9yZGVyLXJhZGl1czoxNnB4OyBwYWRkaW5nOjIwcHg7IH0KICAuc3RhdC1sYWJlbCB7IGZvbnQtc2l6ZToxMnB4OyBjb2xvcjojOWNhM2FmOyBmb250LXdlaWdodDo2MDA7IHRleHQtdHJhbnNmb3JtOnVwcGVyY2FzZTsgbGV0dGVyLXNwYWNpbmc6MXB4OyBtYXJnaW4tYm90dG9tOjhweDsgfQogIC5zdGF0LXZhbCB7IGZvbnQtc2l6ZToyOHB4OyBmb250LXdlaWdodDo5MDA7IGNvbG9yOndoaXRlOyBtYXJnaW4tYm90dG9tOjRweDsgfQogIC5zdGF0LWNoYW5nZSB7IGZvbnQtc2l6ZToxMnB4OyBmb250LXdlaWdodDo2MDA7IH0KICAuc3RhdC1jaGFuZ2UudXAgeyBjb2xvcjojNGFkZTgwOyB9CiAgLnN0YXQtY2hhbmdlLmRvd24geyBjb2xvcjojZjg3MTcxOyB9CiAgLnNlY3Rpb24tdGl0bGUgeyBmb250LXNpemU6MTVweDsgZm9udC13ZWlnaHQ6NzAwOyBjb2xvcjp3aGl0ZTsgbWFyZ2luLWJvdHRvbToxNHB4OyB9CiAgLmFjdGl2aXR5IHsgYmFja2dyb3VuZDojMTMxMTJhOyBib3JkZXI6MXB4IHNvbGlkICMyZDJiNTA7IGJvcmRlci1yYWRpdXM6MTZweDsgcGFkZGluZzoyMHB4OyB9CiAgLmFjdGl2aXR5LWl0ZW0geyBkaXNwbGF5OmZsZXg7IGFsaWduLWl0ZW1zOmNlbnRlcjsgZ2FwOjEycHg7IHBhZGRpbmc6MTBweCAwOyBib3JkZXItYm90dG9tOjFweCBzb2xpZCAjMmQyYjUwOyB9CiAgLmFjdGl2aXR5LWl0ZW06bGFzdC1jaGlsZCB7IGJvcmRlci1ib3R0b206bm9uZTsgfQogIC5hY3Rpdml0eS1kb3QgeyB3aWR0aDo4cHg7IGhlaWdodDo4cHg7IGJvcmRlci1yYWRpdXM6NTAlOyBmbGV4LXNocmluazowOyB9CiAgLmFjdGl2aXR5LXRleHQgeyBmb250LXNpemU6MTNweDsgY29sb3I6I2QxZDVkYjsgZmxleDoxOyB9CiAgLmFjdGl2aXR5LXRpbWUgeyBmb250LXNpemU6MTJweDsgY29sb3I6IzZiNzI4MDsgfQo8L3N0eWxlPgo8L2hlYWQ+Cjxib2R5Pgo8ZGl2IGNsYXNzPSJzaWRlYmFyIj4KICA8ZGl2IGNsYXNzPSJsb2dvIj5NaWNyb1F1ZXN0PC9kaXY+CiAgPGRpdiBjbGFzcz0ibmF2LXNlY3Rpb24iPk1haW48L2Rpdj4KICA8ZGl2IGNsYXNzPSJuYXYtbGluayBhY3RpdmUiPjxkaXYgY2xhc3M9ImRvdCI+PC9kaXY+RGFzaGJvYXJkPC9kaXY+CiAgPGRpdiBjbGFzcz0ibmF2LWxpbmsiPjxkaXYgY2xhc3M9ImRvdCI+PC9kaXY+Q2hhbGxlbmdlczwvZGl2PgogIDxkaXYgY2xhc3M9Im5hdi1saW5rIj48ZGl2IGNsYXNzPSJkb3QiPjwvZGl2PkxlYWRlcmJvYXJkPC9kaXY+CiAgPGRpdiBjbGFzcz0ibmF2LXNlY3Rpb24iIHN0eWxlPSJtYXJnaW4tdG9wOjE2cHgiPkFjY291bnQ8L2Rpdj4KICA8ZGl2IGNsYXNzPSJuYXYtbGluayI+PGRpdiBjbGFzcz0iZG90Ij48L2Rpdj5Qcm9maWxlPC9kaXY+CiAgPGRpdiBjbGFzcz0ibmF2LWxpbmsiPjxkaXYgY2xhc3M9ImRvdCI+PC9kaXY+U2V0dGluZ3M8L2Rpdj4KPC9kaXY+CjxkaXYgY2xhc3M9Im1haW4iPgogIDxkaXYgY2xhc3M9InRvcGJhciI+CiAgICA8aDI+RGFzaGJvYXJkPC9oMj4KICAgIDxkaXYgY2xhc3M9InRvcGJhci1yaWdodCI+CiAgICAgIDxkaXYgY2xhc3M9InNlYXJjaCI+PHNwYW4gc3R5bGU9ImNvbG9yOiM0YjU1NjM7Zm9udC1zaXplOjEzcHgiPuKMlTwvc3Bhbj48aW5wdXQgcGxhY2Vob2xkZXI9IlNlYXJjaC4uLiIgLz48L2Rpdj4KICAgICAgPGRpdiBjbGFzcz0iYXZhdGFyIj48L2Rpdj4KICAgIDwvZGl2PgogIDwvZGl2PgogIDxkaXYgY2xhc3M9ImNvbnRlbnQiPgogICAgPGRpdiBjbGFzcz0ic3RhdHMiPgogICAgICA8ZGl2IGNsYXNzPSJzdGF0LWNhcmQiPjxkaXYgY2xhc3M9InN0YXQtbGFiZWwiPlhQIEVhcm5lZDwvZGl2PjxkaXYgY2xhc3M9InN0YXQtdmFsIj4xLDI0MDwvZGl2PjxkaXYgY2xhc3M9InN0YXQtY2hhbmdlIHVwIj7ihpEgMTIlIHRoaXMgd2VlazwvZGl2PjwvZGl2PgogICAgICA8ZGl2IGNsYXNzPSJzdGF0LWNhcmQiPjxkaXYgY2xhc3M9InN0YXQtbGFiZWwiPkNoYWxsZW5nZXMgRG9uZTwvZGl2PjxkaXYgY2xhc3M9InN0YXQtdmFsIj4yNDwvZGl2PjxkaXYgY2xhc3M9InN0YXQtY2hhbmdlIHVwIj7ihpEgMyB0b2RheTwvZGl2PjwvZGl2PgogICAgICA8ZGl2IGNsYXNzPSJzdGF0LWNhcmQiPjxkaXYgY2xhc3M9InN0YXQtbGFiZWwiPkN1cnJlbnQgU3RyZWFrPC9kaXY+PGRpdiBjbGFzcz0ic3RhdC12YWwiPjcg8J+UpTwvZGl2PjxkaXYgY2xhc3M9InN0YXQtY2hhbmdlIHVwIj5QZXJzb25hbCBiZXN0ITwvZGl2PjwvZGl2PgogICAgPC9kaXY+CiAgICA8ZGl2IGNsYXNzPSJzZWN0aW9uLXRpdGxlIj5SZWNlbnQgQWN0aXZpdHk8L2Rpdj4KICAgIDxkaXYgY2xhc3M9ImFjdGl2aXR5Ij4KICAgICAgPGRpdiBjbGFzcz0iYWN0aXZpdHktaXRlbSI+PGRpdiBjbGFzcz0iYWN0aXZpdHktZG90IiBzdHlsZT0iYmFja2dyb3VuZDojNmM2M2ZmIj48L2Rpdj48ZGl2IGNsYXNzPSJhY3Rpdml0eS10ZXh0Ij5Db21wbGV0ZWQgIkdsYXNzbW9ycGhpc20gQ2FyZCIgY2hhbGxlbmdlPC9kaXY+PGRpdiBjbGFzcz0iYWN0aXZpdHktdGltZSI+Mm0gYWdvPC9kaXY+PC9kaXY+CiAgICAgIDxkaXYgY2xhc3M9ImFjdGl2aXR5LWl0ZW0iPjxkaXYgY2xhc3M9ImFjdGl2aXR5LWRvdCIgc3R5bGU9ImJhY2tncm91bmQ6IzRhZGU4MCI+PC9kaXY+PGRpdiBjbGFzcz0iYWN0aXZpdHktdGV4dCI+RWFybmVkICJPbiBGaXJlIiBiYWRnZSDigJQgMyBkYXkgc3RyZWFrITwvZGl2PjxkaXYgY2xhc3M9ImFjdGl2aXR5LXRpbWUiPjFoIGFnbzwvZGl2PjwvZGl2PgogICAgICA8ZGl2IGNsYXNzPSJhY3Rpdml0eS1pdGVtIj48ZGl2IGNsYXNzPSJhY3Rpdml0eS1kb3QiIHN0eWxlPSJiYWNrZ3JvdW5kOiNmYmJmMjQiPjwvZGl2PjxkaXYgY2xhc3M9ImFjdGl2aXR5LXRleHQiPlJlYWNoZWQgTGV2ZWwgMzogQ29kZXI8L2Rpdj48ZGl2IGNsYXNzPSJhY3Rpdml0eS10aW1lIj5ZZXN0ZXJkYXk8L2Rpdj48L2Rpdj4KICAgIDwvZGl2PgogIDwvZGl2Pgo8L2Rpdj4KPC9ib2R5Pgo8L2h0bWw+', $$<!DOCTYPE html>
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
</html>$$, '["Use display:flex on body with the sidebar as a fixed-width child (flex-shrink:0) and main as flex:1.", "The main area is also display:flex; flex-direction:column \u2014 topbar is fixed height, content is flex:1; overflow-y:auto.", "For the stat cards grid, use display:grid; grid-template-columns:repeat(3,1fr); gap:16px."]', '[{"title": "3-column grid", "code": "display: grid;\\ngrid-template-columns: repeat(3, 1fr);\\ngap: 16px;"}, {"title": "Gradient text", "code": "background: linear-gradient(135deg, #6c63ff, #e040fb);\\n-webkit-background-clip: text;\\n-webkit-text-fill-color: transparent;"}]')
ON CONFLICT (id) DO NOTHING;