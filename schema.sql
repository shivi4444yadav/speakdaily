-- =====================================================================
-- SpeakDaily - Supabase Database Schema & Row Level Security Setup
-- =====================================================================
-- Run this entire script in your Supabase Dashboard -> SQL Editor -> Run
-- =====================================================================

-- 1. PROFILES TABLE (Linked to Supabase Auth users)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT,
    name TEXT DEFAULT 'Speaker',
    avatar_url TEXT,
    streak INTEGER DEFAULT 1,
    last_active_date DATE DEFAULT CURRENT_DATE,
    level TEXT DEFAULT 'intermediate' CHECK (level IN ('beginner', 'intermediate', 'advanced')),
    xp INTEGER DEFAULT 150,
    goal TEXT DEFAULT 'everyday' CHECK (goal IN ('career', 'everyday', 'accent', 'travel')),
    daily_target_minutes INTEGER DEFAULT 15,
    total_minutes_spoken INTEGER DEFAULT 0,
    avg_pronunciation_score INTEGER DEFAULT 90,
    daily_plan_completed JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. SPEAKING SESSIONS TABLE (Logs every speech challenge, practice & test)
CREATE TABLE IF NOT EXISTS public.speaking_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    session_type TEXT NOT NULL CHECK (session_type IN ('challenge', 'chat', 'pronunciation', 'roleplay', 'twister')),
    title TEXT NOT NULL,
    prompt TEXT,
    transcript TEXT,
    fluency_score INTEGER DEFAULT 0,
    wpm INTEGER DEFAULT 0,
    duration_seconds INTEGER DEFAULT 0,
    grammar_notes JSONB DEFAULT '[]'::jsonb,
    vocab_upgrades JSONB DEFAULT '[]'::jsonb,
    target_vocab_used JSONB DEFAULT '[]'::jsonb,
    audio_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. USER VOCABULARY TABLE (Flashcards & Word Mastery)
CREATE TABLE IF NOT EXISTS public.user_vocabulary (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    word TEXT NOT NULL,
    status TEXT DEFAULT 'mastered' CHECK (status IN ('learning', 'mastered', 'review')),
    quizzes_taken INTEGER DEFAULT 1,
    quizzes_correct INTEGER DEFAULT 1,
    last_reviewed_at TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT user_word_unique UNIQUE (user_id, word)
);

-- 4. USER ACHIEVEMENTS TABLE (Badges unlocked by users)
CREATE TABLE IF NOT EXISTS public.user_achievements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    badge_id TEXT NOT NULL,
    unlocked_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT user_badge_unique UNIQUE (user_id, badge_id)
);

-- 5. USER ROLEPLAYS TABLE (Role-play progress & goals met)
CREATE TABLE IF NOT EXISTS public.user_roleplays (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    scenario_id TEXT NOT NULL,
    scenario_title TEXT,
    objectives_completed INTEGER DEFAULT 0,
    total_objectives INTEGER DEFAULT 3,
    completed_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================================
-- PERFORMANCE INDEXES
-- =====================================================================
CREATE INDEX IF NOT EXISTS idx_speaking_sessions_user_id ON public.speaking_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_speaking_sessions_created_at ON public.speaking_sessions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_user_vocabulary_user_id ON public.user_vocabulary(user_id);
CREATE INDEX IF NOT EXISTS idx_user_achievements_user_id ON public.user_achievements(user_id);
CREATE INDEX IF NOT EXISTS idx_user_roleplays_user_id ON public.user_roleplays(user_id);

-- =====================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- =====================================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.speaking_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_vocabulary ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roleplays ENABLE ROW LEVEL SECURITY;

-- Profiles Policies
CREATE POLICY "Users can view own profile" 
    ON public.profiles FOR SELECT 
    USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" 
    ON public.profiles FOR INSERT 
    WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile" 
    ON public.profiles FOR UPDATE 
    USING (auth.uid() = id);

-- Speaking Sessions Policies
CREATE POLICY "Users can view own speaking sessions" 
    ON public.speaking_sessions FOR SELECT 
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own speaking sessions" 
    ON public.speaking_sessions FOR INSERT 
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own speaking sessions" 
    ON public.speaking_sessions FOR DELETE 
    USING (auth.uid() = user_id);

-- User Vocabulary Policies
CREATE POLICY "Users can view own vocabulary" 
    ON public.user_vocabulary FOR SELECT 
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own vocabulary" 
    ON public.user_vocabulary FOR INSERT 
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own vocabulary" 
    ON public.user_vocabulary FOR UPDATE 
    USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own vocabulary" 
    ON public.user_vocabulary FOR DELETE 
    USING (auth.uid() = user_id);

-- User Achievements Policies
CREATE POLICY "Users can view own achievements" 
    ON public.user_achievements FOR SELECT 
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own achievements" 
    ON public.user_achievements FOR INSERT 
    WITH CHECK (auth.uid() = user_id);

-- User Roleplays Policies
CREATE POLICY "Users can view own roleplays" 
    ON public.user_roleplays FOR SELECT 
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own roleplays" 
    ON public.user_roleplays FOR INSERT 
    WITH CHECK (auth.uid() = user_id);

-- =====================================================================
-- AUTOMATIC PROFILE CREATION TRIGGER ON USER SIGNUP
-- =====================================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (
        id,
        email,
        name,
        avatar_url,
        streak,
        level,
        xp,
        goal,
        daily_target_minutes,
        total_minutes_spoken,
        avg_pronunciation_score
    ) VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1)),
        NEW.raw_user_meta_data->>'avatar_url',
        1,
        'intermediate',
        150,
        'everyday',
        15,
        0,
        90
    );

    -- Seed 3 default starter achievements
    INSERT INTO public.user_achievements (user_id, badge_id) VALUES
        (NEW.id, 'first_speech'),
        (NEW.id, 'streak_3');

    -- Seed initial vocabulary words
    INSERT INTO public.user_vocabulary (user_id, word, status) VALUES
        (NEW.id, 'Eloquent', 'mastered'),
        (NEW.id, 'Resilience', 'mastered'),
        (NEW.id, 'Spontaneous', 'mastered');

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Recreate trigger cleanly
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- =====================================================================
-- OPTIONAL: STORAGE BUCKET FOR VOICE RECORDINGS
-- =====================================================================
-- In your Supabase dashboard:
-- Go to Storage -> Create a new public bucket called "voice_recordings".
-- This allows SpeakDaily to store audio recordings (.webm) permanently!
