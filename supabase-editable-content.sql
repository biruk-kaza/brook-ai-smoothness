-- =====================================================================
-- BROOK AI — editable content + admin security
-- Run once in the Supabase SQL editor (Dashboard > SQL Editor > New query).
-- Safe to run again.
--
-- What this does
--   1. Creates site_content, the table behind /admin → "Page text".
--   2. Makes sure service_items exists (the site reads service_items;
--      older setup scripts created services_list instead).
--   3. Creates the public "site-images" storage bucket for logo / team photos.
--   4. Locks writes to admins only. Before this, any signed-in user could edit
--      the site, and the old supabase-admin-setup.sql allowed anyone to.
--   5. Gives your admin email(s) the admin role (last section).
-- =====================================================================

-- 0. Roles (already in your first migration; repeated so this file stands alone)
DO $$ BEGIN
  CREATE TYPE public.app_role AS ENUM ('admin', 'moderator', 'user');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

CREATE TABLE IF NOT EXISTS public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role public.app_role NOT NULL,
  UNIQUE (user_id, role)
);
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;

DROP POLICY IF EXISTS "Users can view their own roles" ON public.user_roles;
CREATE POLICY "Users can view their own roles" ON public.user_roles
  FOR SELECT TO authenticated USING (user_id = auth.uid());

-- 1. Editable page text -------------------------------------------------
CREATE TABLE IF NOT EXISTS public.site_content (
  key text PRIMARY KEY,
  value jsonb NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;

-- 2. Services table the site actually reads -----------------------------
CREATE TABLE IF NOT EXISTS public.service_items (
  id text PRIMARY KEY,
  icon text,
  title_en text, title_am text,
  short_desc_en text, short_desc_am text,
  full_desc_en text, full_desc_am text,
  features_en text[] DEFAULT '{}', features_am text[] DEFAULT '{}',
  sort_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE public.service_items ENABLE ROW LEVEL SECURITY;

-- The three original services, only if the table is empty
INSERT INTO public.service_items (id, icon, title_en, title_am, short_desc_en, short_desc_am, full_desc_en, full_desc_am, features_en, features_am, sort_order)
SELECT * FROM (VALUES
  ('ai-automation', 'Workflow', 'AI Automation', 'AI አውቶሜሽን',
   'Streamline operations with intelligent automation solutions', 'በብልህ አውቶሜሽን መፍትሄዎች ስራዎችን ያቀላጥፉ',
   'Transform your business processes with our cutting-edge AI automation solutions. We implement intelligent systems that reduce manual work, minimize errors, and dramatically increase efficiency across your organization.',
   'የንግድ ሂደቶችዎን በዘመናዊ የAI አውቶሜሽን መፍትሄዎቻችን ይለውጡ። የእጅ ስራን የሚቀንሱ፣ ስህተቶችን የሚቀንሱ እና በድርጅትዎ ውስጥ ውጤታማነትን በከፍተኛ ሁኔታ የሚጨምሩ ብልህ ስርዓቶችን እንተገብራለን።',
   ARRAY['Workflow Automation','Document Processing','Intelligent Process Automation','Predictive Analytics','Data Pipeline Automation'],
   ARRAY['የስራ ፍሰት አውቶሜሽን','የሰነድ ሂደት','ብልህ የሂደት አውቶሜሽን','ትንበያ ትንተና','የመረጃ ቧንቧ መስመር አውቶሜሽን'], 0),
  ('ai-consulting', 'Compass', 'AI Consulting', 'AI አማካሪ',
   'Strategic guidance for your AI transformation journey', 'ለAI ለውጥ ጉዞዎ ስትራቴጂካዊ መመሪያ',
   'Navigate the complex world of artificial intelligence with our expert consulting services. We help you identify opportunities, develop AI strategies, and implement solutions that align with your business goals.',
   'በባለሙያ አማካሪ አገልግሎቶቻችን የአርቴፊሻል ኢንተለጀንስ ውስብስብ ዓለምን ይዳስሱ። እድሎችን ለመለየት፣ የAI ስትራቴጂዎችን ለማዘጋጀት እና ከንግድ ግቦችዎ ጋር የሚጣጣሙ መፍትሄዎችን ለመተግበር እንረዳዎታለን።',
   ARRAY['AI Readiness Assessment','Strategy Development','Technology Selection','Implementation Roadmap','Training & Support'],
   ARRAY['የAI ዝግጁነት ግምገማ','የስትራቴጂ ልማት','የቴክኖሎጂ ምርጫ','የትግበራ ካርታ','ስልጠና እና ድጋፍ'], 1),
  ('web-development', 'Code2', 'Web Development', 'የድር ልማት',
   'Modern, responsive websites that drive results', 'ዘመናዊ፣ ምላሽ የሚሰጡ ድረ-ገጾች ውጤት የሚያመጡ',
   'Create stunning digital experiences with our web development services. From responsive websites to complex web applications, we build solutions that engage users and drive business growth.',
   'በድር ልማት አገልግሎቶቻችን አስደናቂ ዲጂታል ተሞክሮዎችን ይፍጠሩ። ከምላሽ ሰጪ ድረ-ገጾች እስከ ውስብስብ የድር አፕሊኬሽኖች፣ ተጠቃሚዎችን የሚያሳትፉ እና የንግድ እድገትን የሚያራምዱ መፍትሄዎችን እንገነባለን።',
   ARRAY['Custom Web Applications','E-commerce Solutions','Progressive Web Apps','API Development','Performance Optimization'],
   ARRAY['ብጁ የድር አፕሊኬሽኖች','የኢ-ኮሜርስ መፍትሄዎች','ተራማጅ የድር መተግበሪያዎች','API ልማት','የአፈጻጸም ማመቻቸት'], 2)
) AS seed(id, icon, title_en, title_am, short_desc_en, short_desc_am, full_desc_en, full_desc_am, features_en, features_am, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM public.service_items);

-- 3. Image storage ------------------------------------------------------
INSERT INTO storage.buckets (id, name, public)
VALUES ('site-images', 'site-images', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "site-images public read" ON storage.objects;
CREATE POLICY "site-images public read" ON storage.objects
  FOR SELECT USING (bucket_id = 'site-images');
DROP POLICY IF EXISTS "site-images admin write" ON storage.objects;
CREATE POLICY "site-images admin write" ON storage.objects
  FOR ALL TO authenticated
  USING (bucket_id = 'site-images' AND public.has_role(auth.uid(), 'admin'))
  WITH CHECK (bucket_id = 'site-images' AND public.has_role(auth.uid(), 'admin'));

-- 4. Public read, admin-only write on every content table ---------------
DO $$
DECLARE t text;
DECLARE p record;
BEGIN
  FOREACH t IN ARRAY ARRAY['site_content','service_items','services_content','home_content','about_content',
                           'team_members','testimonials','pricing_plans','contact_info']
  LOOP
    IF to_regclass('public.' || t) IS NULL THEN CONTINUE; END IF;
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t);
    -- remove every old policy (the permissive "allow all" ones included)
    FOR p IN SELECT policyname FROM pg_policies WHERE schemaname = 'public' AND tablename = t LOOP
      EXECUTE format('DROP POLICY %I ON public.%I', p.policyname, t);
    END LOOP;
    EXECUTE format('CREATE POLICY "Public read" ON public.%I FOR SELECT USING (true)', t);
    EXECUTE format('CREATE POLICY "Admins write" ON public.%I FOR ALL TO authenticated
                    USING (public.has_role(auth.uid(), ''admin''))
                    WITH CHECK (public.has_role(auth.uid(), ''admin''))', t);
  END LOOP;
END $$;

-- Live updates in the browser when an admin saves
DO $$ BEGIN
  ALTER PUBLICATION supabase_realtime ADD TABLE public.site_content;
EXCEPTION WHEN OTHERS THEN NULL; END $$;

-- 5. Make yourself an admin --------------------------------------------
-- Replace with the email(s) you sign in with, and the person must already have an account.
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin' FROM auth.users
WHERE lower(email) IN ('birukkida825@gmail.com', 'kidanebiruk33@gmail.com')
ON CONFLICT (user_id, role) DO NOTHING;
