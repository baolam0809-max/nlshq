-- ============================================================
-- EduNLS AI - Supabase Database Schema
-- Run this script in the Supabase SQL Editor
-- Project URL: https://fhikehwfuqlvpajivgae.supabase.co
-- ============================================================

-- 1. Table: lesson_plans (Lưu trữ Giáo án đã tích hợp Năng lực số & AI)
CREATE TABLE IF NOT EXISTS public.lesson_plans (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL DEFAULT 'guest',
    user_name TEXT,
    title TEXT NOT NULL,
    subject TEXT NOT NULL,
    grade TEXT NOT NULL,
    framework TEXT,
    template TEXT,
    status TEXT DEFAULT 'Đã tích hợp NLS',
    original_content TEXT,
    integrated_content TEXT,
    created_at BIGINT NOT NULL DEFAULT (extract(epoch from now()) * 1000)::bigint,
    date_string TEXT,
    tags_count INT DEFAULT 0
);

-- Row Level Security for lesson_plans
ALTER TABLE public.lesson_plans ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public select for lesson_plans" ON public.lesson_plans
    FOR SELECT USING (true);

CREATE POLICY "Allow public insert/update for lesson_plans" ON public.lesson_plans
    FOR ALL USING (true);


-- 2. Table: users_profile (Lưu trữ danh sách Giáo viên & Admin)
CREATE TABLE IF NOT EXISTS public.users_profile (
    uid TEXT PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'teacher',
    school TEXT,
    created_at BIGINT NOT NULL DEFAULT (extract(epoch from now()) * 1000)::bigint
);

-- Row Level Security for users_profile
ALTER TABLE public.users_profile ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public select for users_profile" ON public.users_profile
    FOR SELECT USING (true);

CREATE POLICY "Allow public insert/update for users_profile" ON public.users_profile
    FOR ALL USING (true);


-- 3. Table: audit_logs (Nhật ký tự động các thao tác AI & Hệ thống)
CREATE TABLE IF NOT EXISTS public.audit_logs (
    id TEXT PRIMARY KEY,
    timestamp TEXT NOT NULL,
    created_at_timestamp BIGINT NOT NULL DEFAULT (extract(epoch from now()) * 1000)::bigint,
    user_email TEXT NOT NULL,
    action TEXT NOT NULL,
    details TEXT,
    type TEXT DEFAULT 'info'
);

-- Row Level Security for audit_logs
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public select for audit_logs" ON public.audit_logs
    FOR SELECT USING (true);

CREATE POLICY "Allow public insert for audit_logs" ON public.audit_logs
    FOR ALL USING (true);


-- Sample Initial Seed Data
INSERT INTO public.users_profile (uid, email, name, role, school)
VALUES 
    ('admin-001', 'admin@edunls.edu.vn', 'Quản Trị Viên Hệ Thống (Admin)', 'admin', 'Sở Giáo Dục & Đào Tạo')
ON CONFLICT (uid) DO NOTHING;

INSERT INTO public.audit_logs (id, timestamp, user_email, action, details, type)
VALUES 
    ('log-init', '08:00:00 28/07/2026', 'admin@edunls.edu.vn', 'Khởi tạo Supabase DB', 'Liên kết thành công dự án Supabase fhikehwfuqlvpajivgae.supabase.co', 'success')
ON CONFLICT (id) DO NOTHING;
