-- Sentinel Academia Database Schema
-- This script creates all necessary tables for the learning management system

-- ===========================================
-- USER PROFILES (extends Supabase Auth)
-- ===========================================
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  company_name TEXT,
  company_size TEXT CHECK (company_size IN ('1-10', '11-50', '51-200', '201-500', '500+')),
  industry TEXT,
  role_in_company TEXT,
  subscription_tier TEXT DEFAULT 'explorador' CHECK (subscription_tier IN ('explorador', 'protector', 'estratega')),
  subscription_status TEXT DEFAULT 'active' CHECK (subscription_status IN ('active', 'cancelled', 'past_due', 'trialing')),
  onboarding_completed BOOLEAN DEFAULT FALSE,
  community_points INTEGER DEFAULT 0,
  total_learning_time_minutes INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ===========================================
-- RISK ASSESSMENTS
-- ===========================================
CREATE TABLE IF NOT EXISTS risk_assessments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  assessment_type TEXT NOT NULL CHECK (assessment_type IN ('onboarding', 'fiscal', 'governance', 'compliance')),
  answers JSONB NOT NULL,
  
  -- Scores by dimension (0-100)
  score_materiality INTEGER DEFAULT 0,
  score_business_rationale INTEGER DEFAULT 0,
  score_governance INTEGER DEFAULT 0,
  score_audit INTEGER DEFAULT 0,
  total_score INTEGER DEFAULT 0,
  
  -- Calculated risk level
  risk_level TEXT CHECK (risk_level IN ('bajo', 'moderado', 'alto', 'critico')),
  
  -- AI-generated recommendations
  recommendations JSONB,
  priority_actions JSONB,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ===========================================
-- COURSES (Learning Modules)
-- ===========================================
CREATE TABLE IF NOT EXISTS courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  short_description TEXT,
  thumbnail_url TEXT,
  
  -- Course metadata
  category TEXT NOT NULL CHECK (category IN ('blindaje_fiscal', 'gobierno_corporativo', 'compliance', 'herramientas', 'casos_estudio')),
  difficulty TEXT NOT NULL CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')),
  estimated_hours INTEGER DEFAULT 1,
  
  -- Access control
  is_premium BOOLEAN DEFAULT FALSE,
  required_tier TEXT DEFAULT 'explorador' CHECK (required_tier IN ('explorador', 'protector', 'estratega')),
  
  -- Ordering and status
  order_index INTEGER DEFAULT 0,
  is_published BOOLEAN DEFAULT FALSE,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ===========================================
-- LESSONS (Within Courses)
-- ===========================================
CREATE TABLE IF NOT EXISTS lessons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  slug TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  
  -- Content
  content_type TEXT NOT NULL CHECK (content_type IN ('video', 'article', 'quiz', 'interactive_tool', 'downloadable', 'case_study')),
  video_url TEXT,
  article_content TEXT,
  
  -- For downloadable resources
  resource_url TEXT,
  resource_name TEXT,
  
  -- Lesson metadata
  duration_minutes INTEGER DEFAULT 5,
  order_index INTEGER DEFAULT 0,
  is_premium BOOLEAN DEFAULT FALSE,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  UNIQUE(course_id, slug)
);

-- ===========================================
-- USER PROGRESS
-- ===========================================
CREATE TABLE IF NOT EXISTS user_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  lesson_id UUID NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  
  status TEXT DEFAULT 'not_started' CHECK (status IN ('not_started', 'in_progress', 'completed')),
  progress_percentage INTEGER DEFAULT 0 CHECK (progress_percentage >= 0 AND progress_percentage <= 100),
  time_spent_minutes INTEGER DEFAULT 0,
  
  started_at TIMESTAMP WITH TIME ZONE,
  completed_at TIMESTAMP WITH TIME ZONE,
  last_accessed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  UNIQUE(user_id, lesson_id)
);

-- ===========================================
-- CERTIFICATES
-- ===========================================
CREATE TABLE IF NOT EXISTS certificates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  
  certificate_number TEXT UNIQUE NOT NULL,
  issued_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Certificate metadata
  completion_score INTEGER,
  time_to_complete_hours INTEGER,
  
  UNIQUE(user_id, course_id)
);

-- ===========================================
-- FISCAL ALERTS
-- ===========================================
CREATE TABLE IF NOT EXISTS fiscal_alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  content TEXT,
  
  -- Alert metadata
  severity TEXT NOT NULL CHECK (severity IN ('info', 'warning', 'critical')),
  category TEXT NOT NULL CHECK (category IN ('sat', 'efos', 'jurisprudencia', 'reforma', 'general')),
  
  -- Publication
  is_published BOOLEAN DEFAULT FALSE,
  published_at TIMESTAMP WITH TIME ZONE,
  expires_at TIMESTAMP WITH TIME ZONE,
  
  -- For premium alerts
  is_premium BOOLEAN DEFAULT FALSE,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ===========================================
-- USER ALERT READS (to track what user has seen)
-- ===========================================
CREATE TABLE IF NOT EXISTS user_alert_reads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  alert_id UUID NOT NULL REFERENCES fiscal_alerts(id) ON DELETE CASCADE,
  read_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  UNIQUE(user_id, alert_id)
);

-- ===========================================
-- DIGITAL VAULT (Templates & Documents)
-- ===========================================
CREATE TABLE IF NOT EXISTS vault_documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  
  -- Document details
  category TEXT NOT NULL CHECK (category IN ('actas', 'contratos', 'politicas', 'formatos', 'checklists')),
  file_url TEXT NOT NULL,
  file_type TEXT NOT NULL,
  file_size_bytes INTEGER,
  
  -- Access control
  is_premium BOOLEAN DEFAULT TRUE,
  required_tier TEXT DEFAULT 'protector' CHECK (required_tier IN ('explorador', 'protector', 'estratega')),
  
  -- Metadata
  download_count INTEGER DEFAULT 0,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ===========================================
-- USER DOCUMENT DOWNLOADS
-- ===========================================
CREATE TABLE IF NOT EXISTS user_downloads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  document_id UUID NOT NULL REFERENCES vault_documents(id) ON DELETE CASCADE,
  downloaded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ===========================================
-- INDEXES FOR PERFORMANCE
-- ===========================================
CREATE INDEX IF NOT EXISTS idx_profiles_subscription ON profiles(subscription_tier);
CREATE INDEX IF NOT EXISTS idx_risk_assessments_user ON risk_assessments(user_id);
CREATE INDEX IF NOT EXISTS idx_courses_category ON courses(category);
CREATE INDEX IF NOT EXISTS idx_courses_published ON courses(is_published);
CREATE INDEX IF NOT EXISTS idx_lessons_course ON lessons(course_id);
CREATE INDEX IF NOT EXISTS idx_user_progress_user ON user_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_user_progress_course ON user_progress(course_id);
CREATE INDEX IF NOT EXISTS idx_certificates_user ON certificates(user_id);
CREATE INDEX IF NOT EXISTS idx_fiscal_alerts_published ON fiscal_alerts(is_published, published_at);
CREATE INDEX IF NOT EXISTS idx_vault_documents_category ON vault_documents(category);

-- ===========================================
-- ROW LEVEL SECURITY POLICIES
-- ===========================================

-- Profiles: Users can only read/update their own profile
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Risk Assessments: Users can only access their own assessments
ALTER TABLE risk_assessments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own assessments" ON risk_assessments
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own assessments" ON risk_assessments
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Courses: Everyone can view published courses
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view published courses" ON courses
  FOR SELECT USING (is_published = true);

-- Lessons: Everyone can view lessons of published courses
ALTER TABLE lessons ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view lessons" ON lessons
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM courses 
      WHERE courses.id = lessons.course_id 
      AND courses.is_published = true
    )
  );

-- User Progress: Users can only access their own progress
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own progress" ON user_progress
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own progress" ON user_progress
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own progress" ON user_progress
  FOR UPDATE USING (auth.uid() = user_id);

-- Certificates: Users can view their own certificates
ALTER TABLE certificates ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own certificates" ON certificates
  FOR SELECT USING (auth.uid() = user_id);

-- Fiscal Alerts: Everyone can view published alerts
ALTER TABLE fiscal_alerts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view published alerts" ON fiscal_alerts
  FOR SELECT USING (is_published = true);

-- User Alert Reads: Users can manage their own reads
ALTER TABLE user_alert_reads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own alert reads" ON user_alert_reads
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own alert reads" ON user_alert_reads
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Vault Documents: Everyone can view documents (access controlled in app)
ALTER TABLE vault_documents ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view documents" ON vault_documents
  FOR SELECT USING (true);

-- User Downloads: Users can manage their own downloads
ALTER TABLE user_downloads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own downloads" ON user_downloads
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own downloads" ON user_downloads
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- ===========================================
-- FUNCTIONS
-- ===========================================

-- Function to handle new user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, avatar_url)
  VALUES (
    NEW.id,
    NEW.email,
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'avatar_url'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to auto-create profile on signup
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function to update user learning time
CREATE OR REPLACE FUNCTION public.update_learning_time()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE profiles
  SET total_learning_time_minutes = (
    SELECT COALESCE(SUM(time_spent_minutes), 0)
    FROM user_progress
    WHERE user_id = NEW.user_id
  ),
  updated_at = NOW()
  WHERE id = NEW.user_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to update learning time when progress changes
DROP TRIGGER IF EXISTS on_progress_update ON user_progress;
CREATE TRIGGER on_progress_update
  AFTER INSERT OR UPDATE ON user_progress
  FOR EACH ROW EXECUTE FUNCTION public.update_learning_time();
