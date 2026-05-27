-- Intersections Platform — Supabase Schema
-- Run this in Supabase SQL Editor

-- Purchases table: records every paid transaction
CREATE TABLE IF NOT EXISTS purchases (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT NOT NULL,          -- Clerk user ID
  path_slug TEXT,                 -- NULL when is_pro = true
  is_pro BOOLEAN DEFAULT false,
  amount_paise INTEGER NOT NULL,  -- Amount in paise (1 INR = 100 paise)
  currency TEXT DEFAULT 'INR',
  razorpay_order_id TEXT NOT NULL UNIQUE,
  razorpay_payment_id TEXT,
  razorpay_signature TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'failed')),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Progress table: per-user, per-path learning progress
CREATE TABLE IF NOT EXISTS progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT NOT NULL,
  path_slug TEXT NOT NULL,
  completed_resources TEXT[] DEFAULT '{}',
  current_index INTEGER DEFAULT 0,
  updated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(user_id, path_slug)
);

-- Notes table: per-resource free-text notes
CREATE TABLE IF NOT EXISTS notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT NOT NULL,
  path_slug TEXT NOT NULL,
  resource_id TEXT NOT NULL,
  content TEXT DEFAULT '',
  updated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(user_id, path_slug, resource_id)
);

-- Indexes
CREATE INDEX IF NOT EXISTS purchases_user_id_idx ON purchases(user_id);
CREATE INDEX IF NOT EXISTS purchases_order_id_idx ON purchases(razorpay_order_id);
CREATE INDEX IF NOT EXISTS progress_user_id_idx ON progress(user_id);
CREATE INDEX IF NOT EXISTS notes_user_id_idx ON notes(user_id);

-- Row Level Security
ALTER TABLE purchases ENABLE ROW LEVEL SECURITY;
ALTER TABLE progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE notes ENABLE ROW LEVEL SECURITY;

-- Policies: users can only read their own data
-- Service role (used in API routes) bypasses RLS
CREATE POLICY "Users read own purchases"
  ON purchases FOR SELECT
  USING (user_id = current_setting('app.user_id', true));

CREATE POLICY "Users read own progress"
  ON progress FOR SELECT
  USING (user_id = current_setting('app.user_id', true));

CREATE POLICY "Users manage own progress"
  ON progress FOR ALL
  USING (user_id = current_setting('app.user_id', true));

CREATE POLICY "Users manage own notes"
  ON notes FOR ALL
  USING (user_id = current_setting('app.user_id', true));

-- Helper function: update updated_at timestamp
CREATE OR REPLACE FUNCTION handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER purchases_updated_at BEFORE UPDATE ON purchases
  FOR EACH ROW EXECUTE FUNCTION handle_updated_at();

CREATE TRIGGER progress_updated_at BEFORE UPDATE ON progress
  FOR EACH ROW EXECUTE FUNCTION handle_updated_at();

CREATE TRIGGER notes_updated_at BEFORE UPDATE ON notes
  FOR EACH ROW EXECUTE FUNCTION handle_updated_at();
