-- Supabase Database Schema for Rahil Samant's Aerospace Portfolio
-- Run this in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Profiles table (single row for the portfolio owner)
CREATE TABLE profiles (
  id TEXT PRIMARY KEY DEFAULT 'main',
  name TEXT NOT NULL,
  title TEXT NOT NULL,
  tagline TEXT NOT NULL,
  bio TEXT NOT NULL,
  email TEXT NOT NULL,
  linkedin TEXT NOT NULL,
  github TEXT NOT NULL,
  location TEXT NOT NULL,
  education TEXT NOT NULL,
  field TEXT NOT NULL,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Achievements table
CREATE TABLE achievements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  organization TEXT NOT NULL,
  date DATE NOT NULL,
  icon TEXT NOT NULL DEFAULT 'award',
  category TEXT NOT NULL CHECK (category IN ('certification', 'leadership', 'academic', 'extracurricular')),
  is_published BOOLEAN DEFAULT true,
  "order" INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Certifications table
CREATE TABLE certifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  issuer TEXT NOT NULL,
  date DATE NOT NULL,
  expiry_date DATE,
  credential_id TEXT,
  verification_url TEXT,
  image_url TEXT,
  pdf_url TEXT,
  description TEXT NOT NULL,
  skills TEXT[] DEFAULT '{}',
  is_published BOOLEAN DEFAULT true,
  "order" INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Projects table
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  long_description TEXT,
  category TEXT NOT NULL CHECK (category IN ('uav', 'embedded', 'mechanical', 'cad', 'electronics', 'other')),
  technologies TEXT[] DEFAULT '{}',
  images TEXT[] DEFAULT '{}',
  video_url TEXT,
  github_url TEXT,
  live_url TEXT,
  status TEXT NOT NULL CHECK (status IN ('completed', 'in-progress', 'planned')) DEFAULT 'completed',
  featured BOOLEAN DEFAULT false,
  start_date DATE NOT NULL,
  end_date DATE,
  is_published BOOLEAN DEFAULT true,
  "order" INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- CAD Models table
CREATE TABLE cad_models (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES projects(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  file_url TEXT NOT NULL,
  file_type TEXT NOT NULL CHECK (file_type IN ('stl', 'obj', 'gltf', 'glb')),
  thumbnail_url TEXT,
  category TEXT NOT NULL CHECK (category IN ('aircraft', 'drone', 'engine', 'mechanical', 'structural', 'other')),
  dimensions JSONB,
  is_published BOOLEAN DEFAULT true,
  "order" INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Skills table
CREATE TABLE skills (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('cad', 'mechanical', 'embedded', 'programming', 'soft', 'other')),
  proficiency INTEGER NOT NULL CHECK (proficiency >= 0 AND proficiency <= 100),
  description TEXT,
  is_published BOOLEAN DEFAULT true,
  "order" INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Aviation Interests table
CREATE TABLE aviation_interests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('aircraft', 'propulsion', 'aerodynamics', 'avionics', 'drones', 'space', 'companies')),
  tags TEXT[] DEFAULT '{}',
  image_url TEXT,
  external_url TEXT,
  is_published BOOLEAN DEFAULT true,
  "order" INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Admin Users table (for authentication)
CREATE TABLE admin_users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  name TEXT NOT NULL,
  role TEXT DEFAULT 'admin',
  last_login TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE certifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE cad_models ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE aviation_interests ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- Public read policies (for published content)
CREATE POLICY "Public can view published profile" ON profiles FOR SELECT USING (true);
CREATE POLICY "Public can view published achievements" ON achievements FOR SELECT USING (is_published = true);
CREATE POLICY "Public can view published certifications" ON certifications FOR SELECT USING (is_published = true);
CREATE POLICY "Public can view published projects" ON projects FOR SELECT USING (is_published = true);
CREATE POLICY "Public can view published CAD models" ON cad_models FOR SELECT USING (is_published = true);
CREATE POLICY "Public can view published skills" ON skills FOR SELECT USING (is_published = true);
CREATE POLICY "Public can view published aviation interests" ON aviation_interests FOR SELECT USING (is_published = true);

-- Admin full access policies (using service role)
CREATE POLICY "Admin full access to profiles" ON profiles FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Admin full access to achievements" ON achievements FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Admin full access to certifications" ON certifications FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Admin full access to projects" ON projects FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Admin full access to cad_models" ON cad_models FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Admin full access to skills" ON skills FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Admin full access to aviation_interests" ON aviation_interests FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Admin full access to admin_users" ON admin_users FOR ALL USING (auth.role() = 'service_role');

-- Storage buckets
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES 
  ('portfolio', 'portfolio', true, 52428800, ARRAY['image/*', 'application/pdf', 'model/gltf-binary', 'model/gltf+json', 'model/stl', 'application/octet-stream']),
  ('models', 'models', true, 104857600, ARRAY['model/gltf-binary', 'model/gltf+json', 'model/stl', 'application/octet-stream'])
ON CONFLICT (id) DO NOTHING;

-- Storage policies
CREATE POLICY "Public can view portfolio files" ON storage.objects FOR SELECT USING (bucket_id = 'portfolio');
CREATE POLICY "Admin can upload portfolio files" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'portfolio' AND auth.role() = 'service_role');
CREATE POLICY "Admin can update portfolio files" ON storage.objects FOR UPDATE USING (bucket_id = 'portfolio' AND auth.role() = 'service_role');
CREATE POLICY "Admin can delete portfolio files" ON storage.objects FOR DELETE USING (bucket_id = 'portfolio' AND auth.role() = 'service_role');

CREATE POLICY "Public can view model files" ON storage.objects FOR SELECT USING (bucket_id = 'models');
CREATE POLICY "Admin can upload model files" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'models' AND auth.role() = 'service_role');
CREATE POLICY "Admin can update model files" ON storage.objects FOR UPDATE USING (bucket_id = 'models' AND auth.role() = 'service_role');
CREATE POLICY "Admin can delete model files" ON storage.objects FOR DELETE USING (bucket_id = 'models' AND auth.role() = 'service_role');

-- Insert default profile
INSERT INTO profiles (id, name, title, tagline, bio, email, linkedin, github, location, education, field)
VALUES (
  'main',
  'Rahil Samant',
  'Mechanical Engineering Student | Aspiring Aeronautical Engineer',
  'Engineering My Way Into The Skies',
  'I''m a Mechanical Engineering student at PCCOE, Pune with a deep passion for aerospace engineering. My journey combines academic excellence with hands-on experience in UAV design, embedded systems, and CAD modeling. I''m driven by the dream of contributing to next-generation aircraft and propulsion systems.',
  'rahil.samant@example.com',
  'https://linkedin.com/in/rahil-samant',
  'https://github.com/rahil-samant',
  'Pune, Maharashtra, India',
  'PCCOE, Pune - Mechanical Engineering',
  'Aerospace Engineering'
)
ON CONFLICT (id) DO NOTHING;

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply updated_at triggers
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_achievements_updated_at BEFORE UPDATE ON achievements FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_certifications_updated_at BEFORE UPDATE ON certifications FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_projects_updated_at BEFORE UPDATE ON projects FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_cad_models_updated_at BEFORE UPDATE ON cad_models FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_skills_updated_at BEFORE UPDATE ON skills FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_aviation_interests_updated_at BEFORE UPDATE ON aviation_interests FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_admin_users_updated_at BEFORE UPDATE ON admin_users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Indexes for better performance
CREATE INDEX idx_achievements_published ON achievements(is_published) WHERE is_published = true;
CREATE INDEX idx_certifications_published ON certifications(is_published) WHERE is_published = true;
CREATE INDEX idx_projects_published ON projects(is_published) WHERE is_published = true;
CREATE INDEX idx_cad_models_published ON cad_models(is_published) WHERE is_published = true;
CREATE INDEX idx_skills_published ON skills(is_published) WHERE is_published = true;
CREATE INDEX idx_aviation_interests_published ON aviation_interests(is_published) WHERE is_published = true;
CREATE INDEX idx_cad_models_project ON cad_models(project_id);