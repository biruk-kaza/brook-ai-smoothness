-- Supabase Admin Dashboard Setup
-- This script configures Row Level Security (RLS) policies to allow the admin dashboard to function
-- 
-- IMPORTANT: Run this in your Supabase SQL Editor (Dashboard > SQL Editor)
-- After running, all admin dashboard save operations should work properly
--
-- Security Note: This allows public writes to these tables. The admin dashboard
-- is protected by a client-side password. For production, consider implementing
-- proper Supabase authentication with admin roles.

-- Enable RLS on all tables (if not already enabled)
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

-- Verification queries (optional - uncomment to check policies)
-- SELECT tablename, policyname, permissive, roles, cmd, qual 
-- FROM pg_policies 
-- WHERE schemaname = 'public' 
-- ORDER BY tablename, policyname;
