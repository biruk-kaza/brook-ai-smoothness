-- Complete Supabase Setup - Creates all required tables
-- Run this script in your Supabase SQL Editor (Dashboard > SQL Editor)

-- Create testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    content_en TEXT NOT NULL,
    content_am TEXT NOT NULL,
    role_en TEXT NOT NULL,
    role_am TEXT NOT NULL,
    rating INTEGER DEFAULT 5,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create pricing_plans table
CREATE TABLE IF NOT EXISTS pricing_plans (
    id TEXT PRIMARY KEY,
    name_en TEXT NOT NULL,
    name_am TEXT NOT NULL,
    description_en TEXT NOT NULL,
    description_am TEXT NOT NULL,
    price TEXT NOT NULL,
    period_en TEXT,
    period_am TEXT,
    currency TEXT DEFAULT 'BIRR',
    features_en TEXT[] NOT NULL,
    features_am TEXT[] NOT NULL,
    highlighted BOOLEAN DEFAULT false,
    sort_order INTEGER DEFAULT 0
);

-- Create contact_info table
CREATE TABLE IF NOT EXISTS contact_info (
    id SERIAL PRIMARY KEY,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    address_en TEXT NOT NULL,
    address_am TEXT NOT NULL,
    location_en TEXT NOT NULL,
    location_am TEXT NOT NULL,
    hours_en TEXT NOT NULL,
    hours_am TEXT NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create home_content table
CREATE TABLE IF NOT EXISTS home_content (
    id SERIAL PRIMARY KEY,
    title_en TEXT,
    title_am TEXT,
    subtitle_en TEXT,
    subtitle_am TEXT,
    highlight_en TEXT,
    highlight_am TEXT,
    badge_en TEXT,
    badge_am TEXT,
    cta_primary_en TEXT,
    cta_primary_am TEXT,
    cta_secondary_en TEXT,
    cta_secondary_am TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create services_content table
CREATE TABLE IF NOT EXISTS services_content (
    id SERIAL PRIMARY KEY,
    title_en TEXT,
    title_am TEXT,
    description_en TEXT,
    description_am TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create services_list table
CREATE TABLE IF NOT EXISTS services_list (
    id TEXT PRIMARY KEY,
    title_en TEXT,
    title_am TEXT,
    short_desc_en TEXT,
    short_desc_am TEXT,
    full_desc_en TEXT,
    full_desc_am TEXT,
    icon TEXT,
    features_en TEXT[],
    features_am TEXT[],
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create about_content table
CREATE TABLE IF NOT EXISTS about_content (
    id SERIAL PRIMARY KEY,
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
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create team_members table
CREATE TABLE IF NOT EXISTS team_members (
    id SERIAL PRIMARY KEY,
    name TEXT,
    role_en TEXT,
    role_am TEXT,
    bio_en TEXT,
    bio_am TEXT,
    image_url TEXT,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS on all tables
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE pricing_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_info ENABLE ROW LEVEL SECURITY;
ALTER TABLE home_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE services_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE services_list ENABLE ROW LEVEL SECURITY;
ALTER TABLE about_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist (to avoid conflicts)
DROP POLICY IF EXISTS "Enable read access for all users" ON testimonials;
DROP POLICY IF EXISTS "Enable insert for all users" ON testimonials;
DROP POLICY IF EXISTS "Enable update for all users" ON testimonials;
DROP POLICY IF EXISTS "Enable delete for all users" ON testimonials;

DROP POLICY IF EXISTS "Enable read access for all users" ON pricing_plans;
DROP POLICY IF EXISTS "Enable insert for all users" ON pricing_plans;
DROP POLICY IF EXISTS "Enable update for all users" ON pricing_plans;
DROP POLICY IF EXISTS "Enable delete for all users" ON pricing_plans;

DROP POLICY IF EXISTS "Enable read access for all users" ON contact_info;
DROP POLICY IF EXISTS "Enable insert for all users" ON contact_info;
DROP POLICY IF EXISTS "Enable update for all users" ON contact_info;

DROP POLICY IF EXISTS "Enable read access for all users" ON home_content;
DROP POLICY IF EXISTS "Enable insert for all users" ON home_content;
DROP POLICY IF EXISTS "Enable update for all users" ON home_content;

DROP POLICY IF EXISTS "Enable read access for all users" ON services_content;
DROP POLICY IF EXISTS "Enable insert for all users" ON services_content;
DROP POLICY IF EXISTS "Enable update for all users" ON services_content;

DROP POLICY IF EXISTS "Enable read access for all users" ON services_list;
DROP POLICY IF EXISTS "Enable insert for all users" ON services_list;
DROP POLICY IF EXISTS "Enable update for all users" ON services_list;
DROP POLICY IF EXISTS "Enable delete for all users" ON services_list;

DROP POLICY IF EXISTS "Enable read access for all users" ON about_content;
DROP POLICY IF EXISTS "Enable insert for all users" ON about_content;
DROP POLICY IF EXISTS "Enable update for all users" ON about_content;

DROP POLICY IF EXISTS "Enable read access for all users" ON team_members;
DROP POLICY IF EXISTS "Enable insert for all users" ON team_members;
DROP POLICY IF EXISTS "Enable update for all users" ON team_members;
DROP POLICY IF EXISTS "Enable delete for all users" ON team_members;

-- Create public access policies for testimonials
CREATE POLICY "Enable read access for all users" ON testimonials
    FOR SELECT USING (true);

CREATE POLICY "Enable insert for all users" ON testimonials
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable update for all users" ON testimonials
    FOR UPDATE USING (true);

CREATE POLICY "Enable delete for all users" ON testimonials
    FOR DELETE USING (true);

-- Create public access policies for pricing_plans
CREATE POLICY "Enable read access for all users" ON pricing_plans
    FOR SELECT USING (true);

CREATE POLICY "Enable insert for all users" ON pricing_plans
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable update for all users" ON pricing_plans
    FOR UPDATE USING (true);

CREATE POLICY "Enable delete for all users" ON pricing_plans
    FOR DELETE USING (true);

-- Create public access policies for contact_info
CREATE POLICY "Enable read access for all users" ON contact_info
    FOR SELECT USING (true);

CREATE POLICY "Enable insert for all users" ON contact_info
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable update for all users" ON contact_info
    FOR UPDATE USING (true);

-- Create public access policies for home_content
CREATE POLICY "Enable read access for all users" ON home_content
    FOR SELECT USING (true);

CREATE POLICY "Enable insert for all users" ON home_content
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable update for all users" ON home_content
    FOR UPDATE USING (true);

-- Create public access policies for services_content
CREATE POLICY "Enable read access for all users" ON services_content
    FOR SELECT USING (true);

CREATE POLICY "Enable insert for all users" ON services_content
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable update for all users" ON services_content
    FOR UPDATE USING (true);

-- Create public access policies for services_list
CREATE POLICY "Enable read access for all users" ON services_list
    FOR SELECT USING (true);

CREATE POLICY "Enable insert for all users" ON services_list
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable update for all users" ON services_list
    FOR UPDATE USING (true);

CREATE POLICY "Enable delete for all users" ON services_list
    FOR DELETE USING (true);

-- Create public access policies for about_content
CREATE POLICY "Enable read access for all users" ON about_content
    FOR SELECT USING (true);

CREATE POLICY "Enable insert for all users" ON about_content
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable update for all users" ON about_content
    FOR UPDATE USING (true);

-- Create public access policies for team_members
CREATE POLICY "Enable read access for all users" ON team_members
    FOR SELECT USING (true);

CREATE POLICY "Enable insert for all users" ON team_members
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable update for all users" ON team_members
    FOR UPDATE USING (true);

CREATE POLICY "Enable delete for all users" ON team_members
    FOR DELETE USING (true);
