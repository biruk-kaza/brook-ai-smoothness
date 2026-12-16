-- Home Content Table
CREATE TABLE IF NOT EXISTS public.home_content (
  id BIGINT PRIMARY KEY DEFAULT 1,
  badge_en TEXT,
  badge_am TEXT,
  title_en TEXT,
  title_am TEXT,
  highlight_en TEXT,
  highlight_am TEXT,
  subtitle_en TEXT,
  subtitle_am TEXT,
  cta_primary_en TEXT,
  cta_primary_am TEXT,
  cta_secondary_en TEXT,
  cta_secondary_am TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  CONSTRAINT one_row_only CHECK (id = 1)
);

-- Services Content Table
CREATE TABLE IF NOT EXISTS public.services_content (
  id BIGINT PRIMARY KEY DEFAULT 1,
  title_en TEXT,
  title_am TEXT,
  description_en TEXT,
  description_am TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  CONSTRAINT one_row_only CHECK (id = 1)
);

-- Service Items Table
CREATE TABLE IF NOT EXISTS public.service_items (
  id TEXT PRIMARY KEY,
  icon TEXT,
  title_en TEXT,
  title_am TEXT,
  short_desc_en TEXT,
  short_desc_am TEXT,
  full_desc_en TEXT,
  full_desc_am TEXT,
  features_en TEXT[] DEFAULT '{}',
  features_am TEXT[] DEFAULT '{}',
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- About Content Table
CREATE TABLE IF NOT EXISTS public.about_content (
  id BIGINT PRIMARY KEY DEFAULT 1,
  title_en TEXT,
  title_am TEXT,
  description_en TEXT,
  description_am TEXT,
  mission_title_en TEXT,
  mission_title_am TEXT,
  mission_content_en TEXT,
  mission_content_am TEXT,
  vision_title_en TEXT,
  vision_title_am TEXT,
  vision_content_en TEXT,
  vision_content_am TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  CONSTRAINT one_row_only CHECK (id = 1)
);

-- Team Members Table
CREATE TABLE IF NOT EXISTS public.team_members (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  role_en TEXT,
  role_am TEXT,
  bio_en TEXT,
  bio_am TEXT,
  image_url TEXT,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.home_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.service_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.about_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.team_members ENABLE ROW LEVEL SECURITY;

-- Create Policies (Allowing all for now for ease of setup, but ideally restricted to admins)
-- Note: Replace with proper admin checks if user_roles table exists and works.
CREATE POLICY "Allow authenticated users to manage home_content" ON public.home_content FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated users to manage services_content" ON public.services_content FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated users to manage service_items" ON public.service_items FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated users to manage about_content" ON public.about_content FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated users to manage team_members" ON public.team_members FOR ALL USING (auth.role() = 'authenticated');

-- Public select policies
CREATE POLICY "Allow public read-only access to home_content" ON public.home_content FOR SELECT USING (true);
CREATE POLICY "Allow public read-only access to services_content" ON public.services_content FOR SELECT USING (true);
CREATE POLICY "Allow public read-only access to service_items" ON public.service_items FOR SELECT USING (true);
CREATE POLICY "Allow public read-only access to about_content" ON public.about_content FOR SELECT USING (true);
CREATE POLICY "Allow public read-only access to team_members" ON public.team_members FOR SELECT USING (true);
