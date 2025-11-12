-- ================================================================
-- SUPABASE DATABASE CLEANUP SCRIPT
-- School Website - Admission Flow Rebuild
-- ================================================================
-- IMPORTANT: This will DROP ALL admission-related tables and data
-- Run this script in your Supabase SQL Editor
-- ================================================================

-- Drop existing tables (in reverse order of dependencies)
-- ================================================================

-- Drop payments table
DROP TABLE IF EXISTS public.payments CASCADE;

-- Drop documents table
DROP TABLE IF EXISTS public.documents CASCADE;

-- Drop parent_info table
DROP TABLE IF EXISTS public.parent_info CASCADE;

-- Drop student_info table
DROP TABLE IF EXISTS public.student_info CASCADE;

-- Drop applications table
DROP TABLE IF EXISTS public.applications CASCADE;

-- Drop application_drafts table (if exists)
DROP TABLE IF EXISTS public.application_drafts CASCADE;

-- Drop any old admission-related tables
DROP TABLE IF EXISTS public.admission_forms CASCADE;
DROP TABLE IF EXISTS public.admission_payments CASCADE;
DROP TABLE IF EXISTS public.admission_documents CASCADE;

-- ================================================================
-- Drop Storage Buckets (if you used Supabase Storage)
-- ================================================================
-- Note: Run these in Supabase Storage section, not SQL Editor
-- Or use the Storage UI to delete buckets

-- DELETE FROM storage.buckets WHERE name = 'application-documents';
-- DELETE FROM storage.buckets WHERE name = 'student-photos';
-- DELETE FROM storage.buckets WHERE name = 'payment-proofs';

-- ================================================================
-- Drop old RLS policies
-- ================================================================

-- This will clean up any orphaned policies
-- RLS policies are automatically dropped with CASCADE above

-- ================================================================
-- Verification Query
-- ================================================================
-- Run this to verify all tables are removed

SELECT 
    table_name 
FROM 
    information_schema.tables 
WHERE 
    table_schema = 'public' 
    AND table_type = 'BASE TABLE'
ORDER BY 
    table_name;

-- ================================================================
-- CLEANUP COMPLETE
-- ================================================================
-- You can now run the new schema creation script
-- ================================================================
