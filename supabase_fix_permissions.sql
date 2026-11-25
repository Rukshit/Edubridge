-- ====================================================================
-- EduBridge: API Permissions, RLS Policies & Seed Script
-- Project: https://seamltyqhvuqiywlqthq.supabase.co
-- Run this in Supabase Dashboard -> SQL Editor -> New Query -> Run
-- ====================================================================

-- 1. Grant table & schema access to API roles (fixes Error 42501 Permission Denied)
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL ROUTINES IN SCHEMA public TO anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON ROUTINES TO anon, authenticated, service_role;

-- 2. Make user registration direct & add password_hash
ALTER TABLE public.users DROP CONSTRAINT IF EXISTS users_id_fkey;
ALTER TABLE public.users ALTER COLUMN id SET DEFAULT gen_random_uuid();
ALTER TABLE public.users ADD COLUMN IF NOT EXISTS password_hash TEXT;

-- 3. Enhance parent student links for direct lookup
ALTER TABLE public.parent_student_links ADD COLUMN IF NOT EXISTS student_roll_no TEXT;
ALTER TABLE public.parent_student_links ADD COLUMN IF NOT EXISTS student_name TEXT;

-- 4. Set RLS Policies so frontend can register and log in
-- Departments
DROP POLICY IF EXISTS "Public can view departments" ON public.departments;
CREATE POLICY "Public can view departments" ON public.departments
    FOR SELECT TO anon, authenticated USING (true);

-- Users
DROP POLICY IF EXISTS "Allow user registration" ON public.users;
CREATE POLICY "Allow user registration" ON public.users
    FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "Allow user lookup for login" ON public.users;
CREATE POLICY "Allow user lookup for login" ON public.users
    FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Allow user updates" ON public.users;
CREATE POLICY "Allow user updates" ON public.users
    FOR UPDATE TO anon, authenticated USING (true);

-- Profiles
DROP POLICY IF EXISTS "Allow profile creation" ON public.profiles;
CREATE POLICY "Allow profile creation" ON public.profiles
    FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "Allow profile view" ON public.profiles;
CREATE POLICY "Allow profile view" ON public.profiles
    FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Allow profile update" ON public.profiles;
CREATE POLICY "Allow profile update" ON public.profiles
    FOR UPDATE TO anon, authenticated USING (true);

-- Active Sessions (FR-10 to FR-13 Single Device Session Policy)
DROP POLICY IF EXISTS "Allow active session management" ON public.active_sessions;
CREATE POLICY "Allow active session management" ON public.active_sessions
    FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);

-- Parent-Student Links (FR-21, FR-25)
DROP POLICY IF EXISTS "Allow parent student links" ON public.parent_student_links;
CREATE POLICY "Allow parent student links" ON public.parent_student_links
    FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);

-- Courses, Notices, Guides
DROP POLICY IF EXISTS "Public can view courses" ON public.courses;
CREATE POLICY "Public can view courses" ON public.courses
    FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Public can view notices" ON public.notices;
CREATE POLICY "Public can view notices" ON public.notices
    FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Public can view guides" ON public.guides;
CREATE POLICY "Public can view guides" ON public.guides
    FOR SELECT TO anon, authenticated USING (true);

-- 5. Seed Core Seed Users (Student, Teacher, Parent, Admin)
INSERT INTO public.users (id, email, password_hash, role, account_status) VALUES
    ('a0000000-0000-0000-0000-000000000001', 'alex.chen@university.demo', 'password123', 'student', 'active'),
    ('b0000000-0000-0000-0000-000000000002', 'sarah.jenkins@university.demo', 'password123', 'teacher', 'active'),
    ('c0000000-0000-0000-0000-000000000003', 'david.chen@parent.demo', 'password123', 'parent', 'active'),
    ('d0000000-0000-0000-0000-000000000004', 'robert.vance@university.demo', 'admin123', 'admin', 'active')
ON CONFLICT (email) DO UPDATE SET password_hash = EXCLUDED.password_hash;

INSERT INTO public.profiles (user_id, full_name, preferred_language, student_number, employee_number) VALUES
    ('a0000000-0000-0000-0000-000000000001', 'Alex Chen', 'en', '92410133001', NULL),
    ('b0000000-0000-0000-0000-000000000002', 'Dr. Sarah Jenkins', 'en', NULL, 'EMP-FAC-2024-08'),
    ('c0000000-0000-0000-0000-000000000003', 'David Chen', 'en', NULL, NULL),
    ('d0000000-0000-0000-0000-000000000004', 'Prof. Robert Vance', 'en', NULL, 'EMP-ADM-HOD-01')
ON CONFLICT (user_id) DO UPDATE SET full_name = EXCLUDED.full_name;

-- Seed Sample Parent-Student Link
INSERT INTO public.parent_student_links (parent_user_id, student_user_id, status, relationship, student_roll_no, student_name) VALUES
    ('c0000000-0000-0000-0000-000000000003', 'a0000000-0000-0000-0000-000000000001', 'approved', 'Father', '92410133001', 'Alex Chen')
ON CONFLICT DO NOTHING;

