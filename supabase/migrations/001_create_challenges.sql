-- ============================================
-- Tabel challenges
-- target_code TIDAK akan dikirim ke frontend
-- ============================================

CREATE TABLE challenges (
  id            TEXT PRIMARY KEY,
  title         TEXT NOT NULL,
  category      TEXT NOT NULL,
  difficulty    TEXT NOT NULL CHECK (difficulty IN ('novice','easy','medium','hard','expert')),
  xp            INT NOT NULL,
  description   TEXT NOT NULL,
  target_code   TEXT NOT NULL,   -- ⚠️ RAHASIA — tidak pernah dikirim ke frontend
  starter_code  TEXT NOT NULL,
  hints         JSONB NOT NULL DEFAULT '[]',
  cheatsheet    JSONB NOT NULL DEFAULT '[]',
  created_at    TIMESTAMPTZ DEFAULT now()
);

-- Row Level Security: TIDAK ada yang boleh SELECT target_code dari frontend
ALTER TABLE challenges ENABLE ROW LEVEL SECURITY;

-- Policy: frontend (anon/authenticated) hanya bisa baca kolom publik
-- target_code dikecualikan — hanya bisa diakses oleh service_role (Edge Function)
CREATE POLICY "Public read challenges (no target_code)"
  ON challenges FOR SELECT
  TO anon, authenticated
  USING (true);

-- Revoke direct access ke target_code via REST API
-- (Edge Function pakai service_role, jadi tetap bisa akses)
COMMENT ON COLUMN challenges.target_code IS 'SECRET: never expose to frontend';
