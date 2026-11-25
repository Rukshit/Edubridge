-- ====================================================================
-- EduBridge: PostgreSQL Database Schema & Row-Level Security (RLS)
-- Target System: Supabase PostgreSQL
-- Project URL: https://seamltyqhvuqiywlqthq.supabase.co
-- Based on: EduBridge Software Requirements Specification (SRS) Section 11
-- ====================================================================

-- 1. Enable UUID Extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Core Departments Table
CREATE TABLE IF NOT EXISTS public.departments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT UNIQUE NOT NULL,
    code TEXT UNIQUE NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Seed Initial Departments
INSERT INTO public.departments (name, code) VALUES
    ('Computer Science & Engineering', 'CSE'),
    ('Information & Communication Technology', 'ICT'),
    ('Electronics & Communication Engineering', 'ECE'),
    ('Mathematics & Computing', 'MTH')
ON CONFLICT (code) DO NOTHING;

-- 3. Application Users Table (Syncs with auth.users)
CREATE TABLE IF NOT EXISTS public.users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    role TEXT NOT NULL CHECK (role IN ('student', 'teacher', 'parent', 'admin')),
    account_status TEXT NOT NULL DEFAULT 'active' CHECK (account_status IN ('pending', 'active', 'suspended')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 4. User Profiles Table (1:1 with users)
CREATE TABLE IF NOT EXISTS public.profiles (
    user_id UUID PRIMARY KEY REFERENCES public.users(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    preferred_language TEXT NOT NULL DEFAULT 'en',
    department_id UUID REFERENCES public.departments(id) ON DELETE SET NULL,
    student_number TEXT UNIQUE,
    employee_number TEXT UNIQUE,
    phone TEXT,
    avatar_url TEXT,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 5. Single-Active-Device Session Policy Table (FR-10 to FR-13)
CREATE TABLE IF NOT EXISTS public.active_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID UNIQUE NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    session_token_hash TEXT NOT NULL,
    device_label TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    last_seen_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    expires_at TIMESTAMPTZ NOT NULL DEFAULT (now() + interval '7 days'),
    revoked_at TIMESTAMPTZ
);

-- 6. Parent-Student Links Table (FR-21, FR-25)
CREATE TABLE IF NOT EXISTS public.parent_student_links (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    parent_user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    student_user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    relationship TEXT NOT NULL DEFAULT 'Guardian',
    verified_by UUID REFERENCES public.users(id) ON DELETE SET NULL,
    verified_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT chk_parent_student_different CHECK (parent_user_id <> student_user_id),
    CONSTRAINT uq_parent_student_pair UNIQUE (parent_user_id, student_user_id)
);

-- 7. Academic Courses Table
CREATE TABLE IF NOT EXISTS public.courses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    department_id UUID NOT NULL REFERENCES public.departments(id) ON DELETE CASCADE,
    code TEXT NOT NULL,
    title TEXT NOT NULL,
    term TEXT NOT NULL,
    credits INT NOT NULL DEFAULT 3,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 8. Teacher-Course Staff Mapping
CREATE TABLE IF NOT EXISTS public.course_staff (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
    teacher_user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    CONSTRAINT uq_course_teacher UNIQUE (course_id, teacher_user_id)
);

-- 9. Student-Course Enrollments Table
CREATE TABLE IF NOT EXISTS public.course_enrollments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
    student_user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    term TEXT NOT NULL,
    enrollment_status TEXT NOT NULL DEFAULT 'active' CHECK (enrollment_status IN ('active', 'inactive', 'completed')),
    CONSTRAINT uq_course_student_term UNIQUE (course_id, student_user_id, term)
);

-- 10. Attendance Records Table
CREATE TABLE IF NOT EXISTS public.attendance_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    enrollment_id UUID NOT NULL REFERENCES public.course_enrollments(id) ON DELETE CASCADE,
    class_date DATE NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('present', 'absent', 'late', 'excused')),
    marked_by UUID NOT NULL REFERENCES public.users(id),
    remarks TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT uq_enrollment_class_date UNIQUE (enrollment_id, class_date)
);

-- 11. Academic Marks & Assessments Table
CREATE TABLE IF NOT EXISTS public.marks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    enrollment_id UUID NOT NULL REFERENCES public.course_enrollments(id) ON DELETE CASCADE,
    assessment_name TEXT NOT NULL,
    score NUMERIC NOT NULL CHECK (score >= 0),
    max_score NUMERIC NOT NULL CHECK (max_score > 0 AND score <= max_score),
    marked_by UUID REFERENCES public.users(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 12. Assignments Table
CREATE TABLE IF NOT EXISTS public.assignments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
    created_by UUID NOT NULL REFERENCES public.users(id),
    title TEXT NOT NULL,
    description TEXT,
    due_at TIMESTAMPTZ NOT NULL,
    total_points INT NOT NULL DEFAULT 100,
    attachment_path TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 13. Submissions Table
CREATE TABLE IF NOT EXISTS public.submissions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    assignment_id UUID NOT NULL REFERENCES public.assignments(id) ON DELETE CASCADE,
    student_user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    file_path TEXT,
    submitted_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    status TEXT NOT NULL DEFAULT 'submitted' CHECK (status IN ('submitted', 'graded', 'late')),
    score NUMERIC,
    feedback TEXT,
    CONSTRAINT uq_assignment_student UNIQUE (assignment_id, student_user_id)
);

-- 14. Notices Table
CREATE TABLE IF NOT EXISTS public.notices (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    created_by UUID NOT NULL REFERENCES public.users(id),
    department_id UUID REFERENCES public.departments(id) ON DELETE SET NULL,
    title TEXT NOT NULL,
    category TEXT NOT NULL DEFAULT 'Academic',
    priority TEXT NOT NULL DEFAULT 'General' CHECK (priority IN ('General', 'High', 'Urgent')),
    body TEXT NOT NULL,
    audience JSONB NOT NULL DEFAULT '["student", "teacher", "parent"]'::jsonb,
    published_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 15. Communication Rooms Table (Student-Centered Tri-Party Room)
CREATE TABLE IF NOT EXISTS public.communication_rooms (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_user_id UUID UNIQUE NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    created_by UUID NOT NULL REFERENCES public.users(id),
    status TEXT NOT NULL DEFAULT 'active',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 16. Room Members Mapping Table
CREATE TABLE IF NOT EXISTS public.room_members (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    room_id UUID NOT NULL REFERENCES public.communication_rooms(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    member_role TEXT NOT NULL CHECK (member_role IN ('student', 'teacher', 'parent', 'admin')),
    joined_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    is_active BOOLEAN NOT NULL DEFAULT true,
    CONSTRAINT uq_room_member UNIQUE (room_id, user_id)
);

-- 17. Room Messages Table
CREATE TABLE IF NOT EXISTS public.messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    room_id UUID NOT NULL REFERENCES public.communication_rooms(id) ON DELETE CASCADE,
    sender_user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    body_original TEXT NOT NULL,
    original_language TEXT NOT NULL DEFAULT 'en',
    attachment_path TEXT,
    edited_at TIMESTAMPTZ,
    deleted_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 18. Message Translations Cache Table (FR-36, FR-37)
CREATE TABLE IF NOT EXISTS public.message_translations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    message_id UUID NOT NULL REFERENCES public.messages(id) ON DELETE CASCADE,
    target_language TEXT NOT NULL,
    translated_body TEXT NOT NULL,
    provider TEXT DEFAULT 'google-gemini',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT uq_message_target_lang UNIQUE (message_id, target_language)
);

-- 19. Contextual Guide Articles Table
CREATE TABLE IF NOT EXISTS public.guides (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    language TEXT NOT NULL DEFAULT 'en',
    content TEXT NOT NULL,
    keywords TEXT[] DEFAULT '{}',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 20. Meetings Table
CREATE TABLE IF NOT EXISTS public.meetings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    room_id UUID NOT NULL REFERENCES public.communication_rooms(id) ON DELETE CASCADE,
    created_by UUID NOT NULL REFERENCES public.users(id),
    title TEXT NOT NULL,
    starts_at TIMESTAMPTZ NOT NULL,
    ends_at TIMESTAMPTZ NOT NULL,
    status TEXT NOT NULL DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'in_progress', 'completed', 'cancelled')),
    meeting_url TEXT,
    agenda TEXT,
    language_assistance TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT chk_meeting_times CHECK (ends_at > starts_at)
);

-- 21. Meeting Participants Table
CREATE TABLE IF NOT EXISTS public.meeting_participants (
    meeting_id UUID NOT NULL REFERENCES public.meetings(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    attendance_status TEXT DEFAULT 'invited' CHECK (attendance_status IN ('invited', 'accepted', 'declined', 'attended')),
    PRIMARY KEY (meeting_id, user_id)
);

-- 22. In-App Notifications Table
CREATE TABLE IF NOT EXISTS public.notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    type TEXT NOT NULL,
    title TEXT NOT NULL,
    body TEXT NOT NULL,
    read_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 23. Security & Admin Audit Logs Table
CREATE TABLE IF NOT EXISTS public.audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    actor_user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
    action TEXT NOT NULL,
    entity_type TEXT NOT NULL,
    entity_id TEXT,
    metadata JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ====================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ====================================================================
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.active_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.parent_student_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.course_enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.attendance_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.marks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notices ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.communication_rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.room_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.message_translations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.guides ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.meetings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- Helper function to inspect current user role
CREATE OR REPLACE FUNCTION public.get_auth_role()
RETURNS TEXT AS $$
    SELECT role FROM public.users WHERE id = auth.uid();
$$ LANGUAGE sql STABLE SECURITY DEFINER;

-- 1. Users & Profiles: Read authenticated, update own profile
CREATE POLICY "Users can read all public profiles" ON public.profiles
    FOR SELECT TO authenticated USING (true);

CREATE POLICY "Users can update own profile" ON public.profiles
    FOR UPDATE TO authenticated USING (user_id = auth.uid());

CREATE POLICY "Users can read own user record" ON public.users
    FOR SELECT TO authenticated USING (id = auth.uid() OR public.get_auth_role() = 'admin');

-- 2. Communication Rooms: Only room members and admins can read and post
CREATE POLICY "Room members can view room" ON public.communication_rooms
    FOR SELECT TO authenticated USING (
        EXISTS (
            SELECT 1 FROM public.room_members
            WHERE room_id = communication_rooms.id AND user_id = auth.uid() AND is_active = true
        ) OR public.get_auth_role() = 'admin'
    );

CREATE POLICY "Members can view room messages" ON public.messages
    FOR SELECT TO authenticated USING (
        EXISTS (
            SELECT 1 FROM public.room_members
            WHERE room_id = messages.room_id AND user_id = auth.uid() AND is_active = true
        ) OR public.get_auth_role() = 'admin'
    );

CREATE POLICY "Members can insert room messages" ON public.messages
    FOR INSERT TO authenticated WITH CHECK (
        sender_user_id = auth.uid() AND
        EXISTS (
            SELECT 1 FROM public.room_members
            WHERE room_id = messages.room_id AND user_id = auth.uid() AND is_active = true
        )
    );

-- 3. Parent-Student Links: Parents see their links, Admins see all
CREATE POLICY "Parents see own link requests" ON public.parent_student_links
    FOR SELECT TO authenticated USING (
        parent_user_id = auth.uid() OR student_user_id = auth.uid() OR public.get_auth_role() = 'admin'
    );

CREATE POLICY "Parents can create link requests" ON public.parent_student_links
    FOR INSERT TO authenticated WITH CHECK (
        parent_user_id = auth.uid()
    );

CREATE POLICY "Admins can update link approvals" ON public.parent_student_links
    FOR UPDATE TO authenticated USING (
        public.get_auth_role() = 'admin'
    );

-- 4. Attendance & Marks: Students see own, Parents see approved linked students, Teachers/Admins write
CREATE POLICY "Students and linked parents read attendance" ON public.attendance_records
    FOR SELECT TO authenticated USING (
        EXISTS (
            SELECT 1 FROM public.course_enrollments ce
            WHERE ce.id = attendance_records.enrollment_id
            AND (
                ce.student_user_id = auth.uid() OR
                EXISTS (
                    SELECT 1 FROM public.parent_student_links psl
                    WHERE psl.student_user_id = ce.student_user_id
                    AND psl.parent_user_id = auth.uid()
                    AND psl.status = 'approved'
                )
            )
        ) OR public.get_auth_role() IN ('teacher', 'admin')
    );

-- 5. Notices: Visible to all authenticated users
CREATE POLICY "Everyone reads notices" ON public.notices
    FOR SELECT TO authenticated USING (true);

-- 6. Guides: Readable by all
CREATE POLICY "Everyone reads guides" ON public.guides
    FOR SELECT TO authenticated USING (true);

-- ====================================================================
-- AUTOMATIC AUTH TRIGGER
-- Automatically creates public.users and public.profiles upon auth.users sign-up
-- ====================================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
DECLARE
    user_role TEXT;
    user_name TEXT;
    user_lang TEXT;
BEGIN
    user_role := COALESCE(NEW.raw_user_meta_data->>'role', 'student');
    user_name := COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1));
    user_lang := COALESCE(NEW.raw_user_meta_data->>'preferred_language', 'en');

    INSERT INTO public.users (id, email, role, account_status)
    VALUES (NEW.id, NEW.email, user_role, 'active')
    ON CONFLICT (id) DO NOTHING;

    INSERT INTO public.profiles (user_id, full_name, preferred_language)
    VALUES (NEW.id, user_name, user_lang)
    ON CONFLICT (user_id) DO NOTHING;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

