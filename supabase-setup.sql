-- DevResume AI — Supabase Table Setup
-- Run this in Supabase SQL Editor (https://supabase.com/dashboard → SQL Editor)

CREATE TABLE IF NOT EXISTS public.resumes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_email TEXT NOT NULL,
  github_username TEXT NOT NULL,
  target_role TEXT NOT NULL,
  experience_level TEXT NOT NULL,
  linkedin_input TEXT,
  x_input TEXT,
  ats_score INTEGER,
  generated_resume TEXT,
  improvements TEXT,
  linkedin_summary TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index for fast rate-limit lookups
CREATE INDEX IF NOT EXISTS idx_resumes_user_email_created
  ON public.resumes (user_email, created_at DESC);

-- Allow the service role full access (RLS bypass via service key)
ALTER TABLE public.resumes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Service role full access" ON public.resumes
  FOR ALL USING (true) WITH CHECK (true);
