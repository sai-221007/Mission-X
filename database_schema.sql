-- ===================================================================
-- MISSION X — POSTGRESQL / SUPABASE PERSISTENCE SCHEMA & POLICIES
-- ===================================================================

-- 1. Profiles Table
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  codename TEXT NOT NULL DEFAULT 'VALKYRIE-09',
  callsign TEXT NOT NULL DEFAULT 'Kestrel',
  title TEXT NOT NULL DEFAULT 'Novice Operative',
  level INTEGER NOT NULL DEFAULT 1,
  current_xp INTEGER NOT NULL DEFAULT 45,
  next_level_xp INTEGER NOT NULL DEFAULT 100,
  total_xp INTEGER NOT NULL DEFAULT 45,
  discipline TEXT NOT NULL DEFAULT 'Neural Architecture',
  avatar_seed TEXT DEFAULT 'operative-1',
  theme_accent TEXT NOT NULL DEFAULT 'lime',
  sound_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  reduced_motion BOOLEAN NOT NULL DEFAULT FALSE,
  high_contrast BOOLEAN NOT NULL DEFAULT FALSE,
  active_companion_skin TEXT NOT NULL DEFAULT 'scout',
  companion_mood TEXT NOT NULL DEFAULT 'idle',
  companion_energy INTEGER NOT NULL DEFAULT 85,
  companion_level INTEGER NOT NULL DEFAULT 1,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Missions Table
CREATE TABLE IF NOT EXISTS missions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL CHECK (category IN ('personal', 'professional', 'study', 'creative', 'health')),
  priority TEXT NOT NULL CHECK (priority IN ('low', 'medium', 'high', 'critical')),
  difficulty TEXT NOT NULL CHECK (difficulty IN ('quick', 'standard', 'major', 'legendary')),
  xp_reward INTEGER NOT NULL DEFAULT 25,
  status TEXT NOT NULL DEFAULT 'backlog' CHECK (status IN ('backlog', 'in_progress', 'review', 'completed', 'archived')),
  due_date DATE,
  estimated_minutes INTEGER NOT NULL DEFAULT 30,
  actual_minutes INTEGER,
  subtasks JSONB NOT NULL DEFAULT '[]'::jsonb,
  tags TEXT[] DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  completed_at TIMESTAMP WITH TIME ZONE,
  reward_claimed BOOLEAN NOT NULL DEFAULT FALSE
);

-- 3. XP Ledger Table (Anti-Exploit Audit Log)
CREATE TABLE IF NOT EXISTS xp_ledger (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  source_type TEXT NOT NULL CHECK (source_type IN ('mission', 'focus', 'habit', 'achievement', 'admin')),
  source_id TEXT,
  xp_amount INTEGER NOT NULL CHECK (xp_amount > 0),
  timestamp TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  note TEXT
);

-- 4. Focus Sessions Table
CREATE TABLE IF NOT EXISTS focus_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  mission_id UUID REFERENCES missions(id) ON DELETE SET NULL,
  mission_title TEXT,
  duration_minutes INTEGER NOT NULL,
  completed_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  xp_awarded INTEGER NOT NULL DEFAULT 15,
  type TEXT NOT NULL DEFAULT 'focus' CHECK (type IN ('focus', 'short_break', 'long_break'))
);

-- 5. Habits Table
CREATE TABLE IF NOT EXISTS habits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('personal', 'professional', 'study', 'creative', 'health')),
  frequency TEXT NOT NULL DEFAULT 'daily',
  streak INTEGER NOT NULL DEFAULT 0,
  rest_days_allowed INTEGER NOT NULL DEFAULT 1,
  xp_reward INTEGER NOT NULL DEFAULT 15,
  completed_dates DATE[] DEFAULT '{}',
  last_completed TIMESTAMP WITH TIME ZONE
);

-- 6. Row Level Security Policies (Enforcing Operative Ownership)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE missions ENABLE ROW LEVEL SECURITY;
ALTER TABLE xp_ledger ENABLE ROW LEVEL SECURITY;
ALTER TABLE focus_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE habits ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view and edit own profile"
  ON profiles FOR ALL USING (auth.uid() = id);

CREATE POLICY "Users can manage own missions"
  ON missions FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can view own XP ledger"
  ON xp_ledger FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert ledger entries"
  ON xp_ledger FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can manage own focus sessions"
  ON focus_sessions FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own habits"
  ON habits FOR ALL USING (auth.uid() = user_id);
