-- Create app_role enum for role-based access control
CREATE TYPE public.app_role AS ENUM ('admin', 'moderator', 'user');

-- Create user_roles table for secure role management
CREATE TABLE public.user_roles (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    role app_role NOT NULL,
    UNIQUE (user_id, role)
);

-- Enable RLS on user_roles
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- Create security definer function to check roles (prevents infinite recursion)
CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  )
$$;

-- RLS for user_roles table
CREATE POLICY "Users can view their own roles"
ON public.user_roles FOR SELECT
TO authenticated
USING (user_id = auth.uid());

CREATE POLICY "Admins can manage all roles"
ON public.user_roles FOR ALL
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

-- Drop existing permissive policies on contact_info
DROP POLICY IF EXISTS "Anyone can insert contact_info" ON public.contact_info;
DROP POLICY IF EXISTS "Anyone can update contact_info" ON public.contact_info;
DROP POLICY IF EXISTS "Anyone can read contact_info" ON public.contact_info;

-- Create secure policies for contact_info (public read, admin write)
CREATE POLICY "Public can read contact_info"
ON public.contact_info FOR SELECT
USING (true);

CREATE POLICY "Admins can insert contact_info"
ON public.contact_info FOR INSERT
TO authenticated
WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update contact_info"
ON public.contact_info FOR UPDATE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete contact_info"
ON public.contact_info FOR DELETE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

-- Drop existing permissive policies on testimonials
DROP POLICY IF EXISTS "Anyone can insert testimonials" ON public.testimonials;
DROP POLICY IF EXISTS "Anyone can update testimonials" ON public.testimonials;
DROP POLICY IF EXISTS "Anyone can delete testimonials" ON public.testimonials;
DROP POLICY IF EXISTS "Anyone can read testimonials" ON public.testimonials;

-- Create secure policies for testimonials (public read, admin write)
CREATE POLICY "Public can read testimonials"
ON public.testimonials FOR SELECT
USING (true);

CREATE POLICY "Admins can insert testimonials"
ON public.testimonials FOR INSERT
TO authenticated
WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update testimonials"
ON public.testimonials FOR UPDATE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete testimonials"
ON public.testimonials FOR DELETE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

-- Drop existing permissive policies on pricing_plans
DROP POLICY IF EXISTS "Anyone can insert pricing_plans" ON public.pricing_plans;
DROP POLICY IF EXISTS "Anyone can update pricing_plans" ON public.pricing_plans;
DROP POLICY IF EXISTS "Anyone can delete pricing_plans" ON public.pricing_plans;
DROP POLICY IF EXISTS "Anyone can read pricing_plans" ON public.pricing_plans;

-- Create secure policies for pricing_plans (public read, admin write)
CREATE POLICY "Public can read pricing_plans"
ON public.pricing_plans FOR SELECT
USING (true);

CREATE POLICY "Admins can insert pricing_plans"
ON public.pricing_plans FOR INSERT
TO authenticated
WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update pricing_plans"
ON public.pricing_plans FOR UPDATE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete pricing_plans"
ON public.pricing_plans FOR DELETE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));