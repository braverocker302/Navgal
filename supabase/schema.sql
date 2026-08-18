-- ==============================================================================
-- NAVGAL AEROSPACE — SUPABASE POSTGRESQL SCHEMA & SECURITY CONFIGURATION
-- ==============================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. User Profiles & Role-Based Authorization
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT,
  role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('admin', 'editor', 'user')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Trigger to automatically create profile on new user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email),
    COALESCE(NEW.raw_user_meta_data->>'role', 'user')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Helper function to check if current user is an admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 2. Audit Logs Table
CREATE TABLE IF NOT EXISTS public.admin_audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  user_email TEXT NOT NULL,
  action TEXT NOT NULL, -- CREATE, UPDATE, DELETE, PUBLISH, ARCHIVE
  content_type TEXT NOT NULL, -- hero, team, nav_program, news, etc.
  content_id TEXT,
  changes JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Site Settings & Global Navigation
CREATE TABLE IF NOT EXISTS public.site_settings (
  id TEXT PRIMARY KEY DEFAULT 'global',
  company_name TEXT NOT NULL DEFAULT 'Navgal Aerospace',
  tagline TEXT NOT NULL DEFAULT 'Next-Generation Orbital Architecture & In-Space Propulsion',
  logo_url TEXT DEFAULT '/assets/branding/Primary Logo.png',
  favicon_url TEXT DEFAULT '/favicon.ico',
  contact_email TEXT DEFAULT 'info@navgalaerospace.com',
  phone TEXT DEFAULT '+91 98765 43210',
  address TEXT DEFAULT 'Navgal Aerospace Labs, Tamil Nadu, India',
  social_links JSONB NOT NULL DEFAULT '{
    "linkedin": "https://www.linkedin.com/company/navgal-aerospace/",
    "instagram": "https://www.instagram.com/navgal_aero/",
    "youtube": "",
    "twitter": "https://twitter.com/navgalaero",
    "github": "https://github.com/braverocker302/Navgal"
  }'::jsonb,
  navbar_items JSONB NOT NULL DEFAULT '[
    {"label": "Mission", "href": "#mission"},
    {"label": "About", "href": "#about"},
    {"label": "NAV Program", "href": "#nav-program"},
    {"label": "Technology", "href": "#technology"},
    {"label": "R&D", "href": "#research"},
    {"label": "Orbital", "href": "#orbital"},
    {"label": "Mission Control", "href": "#mission-control"},
    {"label": "Team", "href": "#team"},
    {"label": "Projects", "href": "#projects"},
    {"label": "News", "href": "#news"},
    {"label": "Gallery", "href": "#gallery"},
    {"label": "Careers", "href": "#careers"},
    {"label": "Contact", "href": "#contact"}
  ]'::jsonb,
  footer_text TEXT DEFAULT 'Engineering advanced in-space propulsion, launch architectures, and orbital sustainability platforms for interplanetary missions.',
  copyright TEXT DEFAULT '© 2026 Navgal Aerospace Systems. All rights reserved.',
  seo JSONB NOT NULL DEFAULT '{
    "title": "Navgal Aerospace | Next-Gen Propulsion & Orbital Systems",
    "description": "Pioneering advanced dual-fuel systems and onboard resource generation to drive cost-effective access to space and ensure orbital sustainability.",
    "og_image": "/assets/branding/Primary Logo.png"
  }'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Hero Section
CREATE TABLE IF NOT EXISTS public.hero (
  id TEXT PRIMARY KEY DEFAULT 'hero_main',
  eyebrow TEXT NOT NULL DEFAULT 'AEROSPACE ENGINEERING // ORBITAL SYSTEMS',
  title TEXT NOT NULL DEFAULT 'Pioneering Next-Generation Orbital Architecture',
  highlight_word TEXT NOT NULL DEFAULT 'Orbital Architecture',
  description TEXT NOT NULL DEFAULT 'Engineering advanced propulsion, high-cadence launch systems, and orbital sustainability platforms for interplanetary space operations.',
  primary_cta_text TEXT NOT NULL DEFAULT 'Explore Navgal',
  primary_cta_url TEXT NOT NULL DEFAULT '#about',
  secondary_cta_text TEXT NOT NULL DEFAULT 'Explore the NAV Program',
  secondary_cta_url TEXT NOT NULL DEFAULT '#nav-program',
  image_url TEXT DEFAULT '/assets/rockets/navgal-rocket-transparent.png',
  video_url TEXT DEFAULT '/assets/videos/navgal-hero.mp4',
  logo_reveal_video_url TEXT DEFAULT '/assets/branding/Logo Video.mp4',
  telemetry_badge TEXT NOT NULL DEFAULT 'NAV-01: LAUNCHING SOON',
  telemetry_status TEXT NOT NULL DEFAULT 'TELEMETRY STATUS: NOMINAL',
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Mission & Vision
CREATE TABLE IF NOT EXISTS public.missions (
  id TEXT PRIMARY KEY DEFAULT 'mission_vision',
  mission_text TEXT NOT NULL DEFAULT 'Pioneering advanced dual-fuel systems and onboard resource generation to drive cost-effective access to space and ensure orbital sustainability.',
  vision_text TEXT NOT NULL DEFAULT 'To redefine in-space propulsion and orbital logistics through breakthrough propulsion engineering.',
  core_values JSONB NOT NULL DEFAULT '[
    {"title": "Propulsion Innovation", "desc": "Dual-fuel high efficiency cycles designed for deep space missions."},
    {"title": "Orbital Sustainability", "desc": "Active debris management and in-orbit resource infrastructure."},
    {"title": "Cost Efficiency", "desc": "Breakthrough economics for small-to-medium payload deployment."}
  ]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. About Section
CREATE TABLE IF NOT EXISTS public.about (
  id TEXT PRIMARY KEY DEFAULT 'about_main',
  title TEXT NOT NULL DEFAULT 'Engineering the Future of Deep Space Logistics',
  description TEXT NOT NULL DEFAULT 'Navgal Aerospace is an Indian aerospace startup dedicated to creating transformative propulsion architectures and orbital sustainability platforms.',
  philosophy TEXT NOT NULL DEFAULT 'We believe in iterative, hardware-driven development backed by rigorous computation fluid dynamics and empirical ground testing.',
  why_navgal TEXT NOT NULL DEFAULT 'As low Earth orbit becomes increasingly congested and lunar/Mars missions expand, the need for agile in-space propulsion and debris mitigation is critical.',
  long_term_direction TEXT NOT NULL DEFAULT 'Expanding from suborbital testbeds (NAV-1) to multi-stage orbital delivery vehicles and autonomous rendezvous deorbit tugs.',
  images JSONB DEFAULT '["/assets/gallery/test-stand.jpg"]'::jsonb,
  cta_text TEXT DEFAULT 'Learn About Our Technologies',
  cta_url TEXT DEFAULT '#technology',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. NAV Rocket Program (NAV-1, NAV-2, NAV-3)
CREATE TABLE IF NOT EXISTS public.nav_programs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT NOT NULL UNIQUE, -- nav-1, nav-2, nav-3
  name TEXT NOT NULL,
  vehicle_type TEXT NOT NULL, -- Sounding Rocket, Two-Stage Launch Vehicle, Orbital Tug
  description TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'PLANNED' CHECK (status IN (
    'PLANNED', 'R&D', 'IN DEVELOPMENT', 'TESTING', 'LAUNCHING SOON', 'ACTIVE', 'COMPLETED', 'COMING SOON', 'ARCHIVED'
  )),
  status_label TEXT NOT NULL DEFAULT 'LAUNCHING SOON',
  hero_image TEXT DEFAULT '/assets/rockets/navgal-rocket-transparent.png',
  gallery_images JSONB DEFAULT '[]'::jsonb,
  video_url TEXT,
  model_3d_url TEXT, -- Path to official .glb if available
  mission_objective TEXT NOT NULL,
  development_info TEXT NOT NULL,
  next_milestone TEXT NOT NULL,
  specs JSONB NOT NULL DEFAULT '{}'::jsonb,
  progress_propulsion INT DEFAULT 0,
  progress_systems INT DEFAULT 0,
  progress_avionics INT DEFAULT 0,
  is_featured BOOLEAN NOT NULL DEFAULT TRUE,
  status_visibility TEXT NOT NULL DEFAULT 'PUBLISHED' CHECK (status_visibility IN ('DRAFT', 'PUBLISHED', 'ARCHIVED')),
  display_order INT NOT NULL DEFAULT 1,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. Technology & Engineering
CREATE TABLE IF NOT EXISTS public.technologies (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  short_description TEXT NOT NULL,
  detailed_description TEXT NOT NULL,
  icon_name TEXT NOT NULL DEFAULT 'Zap',
  image_url TEXT,
  category TEXT NOT NULL DEFAULT 'Advanced Propulsion',
  status TEXT NOT NULL DEFAULT 'PUBLISHED' CHECK (status IN ('DRAFT', 'PUBLISHED', 'ARCHIVED')),
  display_order INT NOT NULL DEFAULT 1,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. Research & Development (R&D)
CREATE TABLE IF NOT EXISTS public.research (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  research_area TEXT NOT NULL,
  description TEXT NOT NULL,
  technical_category TEXT NOT NULL DEFAULT 'Propulsion',
  status_tag TEXT NOT NULL DEFAULT 'RESEARCH' CHECK (status_tag IN ('RESEARCH', 'DEVELOPMENT', 'PROTOTYPE', 'PLANNED')),
  image_url TEXT,
  video_url TEXT,
  status TEXT NOT NULL DEFAULT 'PUBLISHED' CHECK (status IN ('DRAFT', 'PUBLISHED', 'ARCHIVED')),
  display_order INT NOT NULL DEFAULT 1,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 10. Orbital Sustainability
CREATE TABLE IF NOT EXISTS public.orbital_sustainability (
  id TEXT PRIMARY KEY DEFAULT 'orbital_main',
  title TEXT NOT NULL DEFAULT 'Preserving Orbital Ecosystems for Generations',
  description TEXT NOT NULL DEFAULT 'Space-debris tracking, proximity rendezvous dynamics, and controlled deorbiting solutions to ensure sustainable space operations.',
  long_term_vision TEXT NOT NULL DEFAULT 'Autonomous space-debris collection and removal as a cornerstone of future orbital logistics.',
  image_url TEXT,
  video_url TEXT,
  model_3d_url TEXT,
  cta_text TEXT DEFAULT 'Explore Sustainability Roadmap',
  cta_url TEXT DEFAULT '#contact',
  status TEXT NOT NULL DEFAULT 'PUBLISHED' CHECK (status IN ('DRAFT', 'PUBLISHED', 'ARCHIVED')),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 11. Mission Control
CREATE TABLE IF NOT EXISTS public.mission_control (
  id TEXT PRIMARY KEY DEFAULT 'mission_control_main',
  current_mission TEXT NOT NULL DEFAULT 'NAV-01 Suborbital Qualification Flight',
  current_objective TEXT NOT NULL DEFAULT 'Full propulsion burn and suborbital telemetry acquisition test.',
  nav1_status TEXT NOT NULL DEFAULT 'LAUNCHING SOON',
  nav2_status TEXT NOT NULL DEFAULT 'IN DEVELOPMENT',
  nav3_status TEXT NOT NULL DEFAULT 'R&D IN PROGRESS',
  propulsion_status TEXT NOT NULL DEFAULT 'QUALIFIED',
  avionics_status TEXT NOT NULL DEFAULT 'TESTING',
  telemetry_status TEXT NOT NULL DEFAULT 'NOMINAL',
  recovery_status TEXT NOT NULL DEFAULT 'ARMED',
  next_milestone TEXT NOT NULL DEFAULT 'Static Fire Test Stage 1',
  target_launch_date TIMESTAMPTZ DEFAULT '2026-10-15T09:00:00Z',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 12. Education & Outreach
CREATE TABLE IF NOT EXISTS public.education_programs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  image_url TEXT,
  cta_text TEXT NOT NULL DEFAULT 'Join Program',
  link_url TEXT NOT NULL DEFAULT '#contact',
  status TEXT NOT NULL DEFAULT 'PUBLISHED' CHECK (status IN ('DRAFT', 'PUBLISHED', 'ARCHIVED')),
  display_order INT NOT NULL DEFAULT 1,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 13. Projects
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  short_description TEXT NOT NULL,
  full_description TEXT NOT NULL,
  problem TEXT,
  solution TEXT,
  technology TEXT,
  status_badge TEXT NOT NULL DEFAULT 'ACTIVE',
  images JSONB DEFAULT '[]'::jsonb,
  videos JSONB DEFAULT '[]'::jsonb,
  links JSONB DEFAULT '[]'::jsonb,
  date TEXT NOT NULL DEFAULT '2026',
  is_featured BOOLEAN NOT NULL DEFAULT TRUE,
  status TEXT NOT NULL DEFAULT 'PUBLISHED' CHECK (status IN ('DRAFT', 'PUBLISHED', 'ARCHIVED')),
  display_order INT NOT NULL DEFAULT 1,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 14. Team Members (Seeded with official members)
CREATE TABLE IF NOT EXISTS public.team_members (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  department TEXT NOT NULL DEFAULT 'Engineering',
  photo_url TEXT,
  bio TEXT,
  social_links JSONB DEFAULT '{}'::jsonb,
  display_order INT NOT NULL DEFAULT 1,
  status TEXT NOT NULL DEFAULT 'PUBLISHED' CHECK (status IN ('DRAFT', 'PUBLISHED', 'ARCHIVED')),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 15. News & Announcements
CREATE TABLE IF NOT EXISTS public.news_posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  featured_image TEXT,
  category TEXT NOT NULL DEFAULT 'Milestone',
  author TEXT NOT NULL DEFAULT 'Navgal Media Team',
  published_date TEXT NOT NULL DEFAULT '2026-08-15',
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  status TEXT NOT NULL DEFAULT 'PUBLISHED' CHECK (status IN ('DRAFT', 'PUBLISHED', 'ARCHIVED')),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 16. Gallery Items
CREATE TABLE IF NOT EXISTS public.gallery_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('video', 'image')),
  category TEXT NOT NULL DEFAULT 'Testing', -- Rockets, Engineering, Testing, Team, Events, Workshops, Behind the Scenes
  src TEXT NOT NULL,
  aspect TEXT DEFAULT 'wide',
  description TEXT NOT NULL,
  alt_text TEXT,
  display_order INT NOT NULL DEFAULT 1,
  status TEXT NOT NULL DEFAULT 'PUBLISHED' CHECK (status IN ('DRAFT', 'PUBLISHED', 'ARCHIVED')),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 17. Partners & Collaborators
CREATE TABLE IF NOT EXISTS public.partners (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  type TEXT NOT NULL DEFAULT 'Academic', -- Academic, Industry, Research, Government
  description TEXT NOT NULL,
  logo_url TEXT,
  website_url TEXT,
  display_order INT NOT NULL DEFAULT 1,
  status TEXT NOT NULL DEFAULT 'PUBLISHED' CHECK (status IN ('DRAFT', 'PUBLISHED', 'ARCHIVED')),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 18. Careers
CREATE TABLE IF NOT EXISTS public.careers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  department TEXT NOT NULL,
  location TEXT NOT NULL DEFAULT 'Tamil Nadu / Remote',
  type TEXT NOT NULL DEFAULT 'Full-Time',
  experience TEXT NOT NULL DEFAULT '2+ Years',
  description TEXT NOT NULL,
  requirements JSONB NOT NULL DEFAULT '[]'::jsonb,
  status TEXT NOT NULL DEFAULT 'PUBLISHED' CHECK (status IN ('DRAFT', 'PUBLISHED', 'ARCHIVED')),
  display_order INT NOT NULL DEFAULT 1,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 19. Media Assets Library
CREATE TABLE IF NOT EXISTS public.media (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  file_url TEXT NOT NULL,
  file_type TEXT NOT NULL, -- image, video, 3d_model, logo, document
  file_size INT,
  category TEXT NOT NULL DEFAULT 'General',
  alt_text TEXT,
  is_public BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 20. Contact Inquiries & Submissions
CREATE TABLE IF NOT EXISTS public.contact_submissions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT,
  category TEXT NOT NULL DEFAULT 'General',
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'NEW' CHECK (status IN ('NEW', 'READ', 'RESPONDED', 'ARCHIVED')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hero ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.missions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.about ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.nav_programs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.technologies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.research ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orbital_sustainability ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mission_control ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.education_programs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.news_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.partners ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.careers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;

-- 1. Profiles RLS
CREATE POLICY "Public profiles can be viewed by authenticated users" ON public.profiles
  FOR SELECT TO authenticated USING (TRUE);
CREATE POLICY "Admins can manage all profiles" ON public.profiles
  FOR ALL TO authenticated USING (public.is_admin());

-- 2. Audit Logs RLS (Admins only)
CREATE POLICY "Admins can view and create audit logs" ON public.admin_audit_logs
  FOR ALL TO authenticated USING (public.is_admin());

-- 3. Public Read for Published CMS Tables / Admin Full Access
CREATE POLICY "Public can view site settings" ON public.site_settings FOR SELECT USING (TRUE);
CREATE POLICY "Admin can update site settings" ON public.site_settings FOR ALL TO authenticated USING (public.is_admin());

CREATE POLICY "Public can view active hero" ON public.hero FOR SELECT USING (is_active = TRUE);
CREATE POLICY "Admin can update hero" ON public.hero FOR ALL TO authenticated USING (public.is_admin());

CREATE POLICY "Public can view missions" ON public.missions FOR SELECT USING (TRUE);
CREATE POLICY "Admin can update missions" ON public.missions FOR ALL TO authenticated USING (public.is_admin());

CREATE POLICY "Public can view about" ON public.about FOR SELECT USING (TRUE);
CREATE POLICY "Admin can update about" ON public.about FOR ALL TO authenticated USING (public.is_admin());

CREATE POLICY "Public can view published nav programs" ON public.nav_programs FOR SELECT USING (status_visibility = 'PUBLISHED');
CREATE POLICY "Admin can manage nav programs" ON public.nav_programs FOR ALL TO authenticated USING (public.is_admin());

CREATE POLICY "Public can view published technologies" ON public.technologies FOR SELECT USING (status = 'PUBLISHED');
CREATE POLICY "Admin can manage technologies" ON public.technologies FOR ALL TO authenticated USING (public.is_admin());

CREATE POLICY "Public can view published research" ON public.research FOR SELECT USING (status = 'PUBLISHED');
CREATE POLICY "Admin can manage research" ON public.research FOR ALL TO authenticated USING (public.is_admin());

CREATE POLICY "Public can view orbital sustainability" ON public.orbital_sustainability FOR SELECT USING (status = 'PUBLISHED');
CREATE POLICY "Admin can update orbital sustainability" ON public.orbital_sustainability FOR ALL TO authenticated USING (public.is_admin());

CREATE POLICY "Public can view mission control" ON public.mission_control FOR SELECT USING (TRUE);
CREATE POLICY "Admin can update mission control" ON public.mission_control FOR ALL TO authenticated USING (public.is_admin());

CREATE POLICY "Public can view published education" ON public.education_programs FOR SELECT USING (status = 'PUBLISHED');
CREATE POLICY "Admin can manage education" ON public.education_programs FOR ALL TO authenticated USING (public.is_admin());

CREATE POLICY "Public can view published projects" ON public.projects FOR SELECT USING (status = 'PUBLISHED');
CREATE POLICY "Admin can manage projects" ON public.projects FOR ALL TO authenticated USING (public.is_admin());

CREATE POLICY "Public can view published team" ON public.team_members FOR SELECT USING (status = 'PUBLISHED');
CREATE POLICY "Admin can manage team" ON public.team_members FOR ALL TO authenticated USING (public.is_admin());

CREATE POLICY "Public can view published news" ON public.news_posts FOR SELECT USING (status = 'PUBLISHED');
CREATE POLICY "Admin can manage news" ON public.news_posts FOR ALL TO authenticated USING (public.is_admin());

CREATE POLICY "Public can view published gallery" ON public.gallery_items FOR SELECT USING (status = 'PUBLISHED');
CREATE POLICY "Admin can manage gallery" ON public.gallery_items FOR ALL TO authenticated USING (public.is_admin());

CREATE POLICY "Public can view published partners" ON public.partners FOR SELECT USING (status = 'PUBLISHED');
CREATE POLICY "Admin can manage partners" ON public.partners FOR ALL TO authenticated USING (public.is_admin());

CREATE POLICY "Public can view published careers" ON public.careers FOR SELECT USING (status = 'PUBLISHED');
CREATE POLICY "Admin can manage careers" ON public.careers FOR ALL TO authenticated USING (public.is_admin());

CREATE POLICY "Public can view public media" ON public.media FOR SELECT USING (is_public = TRUE);
CREATE POLICY "Admin can manage media" ON public.media FOR ALL TO authenticated USING (public.is_admin());

-- Contact Submissions: Public can INSERT only; Admins can SELECT / UPDATE / DELETE
CREATE POLICY "Anyone can submit contact form" ON public.contact_submissions
  FOR INSERT WITH CHECK (TRUE);
CREATE POLICY "Admins can view and manage submissions" ON public.contact_submissions
  FOR ALL TO authenticated USING (public.is_admin());
