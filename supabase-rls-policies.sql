-- ============================================================================
-- Row Level Security (RLS) Policies for Applications Table
-- ============================================================================
-- This file contains all RLS policies needed for the admission system
-- Run this in Supabase SQL Editor after creating the applications table
-- ============================================================================

-- First, ensure RLS is enabled on the applications table
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist (to allow re-running this script)
DROP POLICY IF EXISTS "Users can view their own applications" ON applications;
DROP POLICY IF EXISTS "Users can insert their own applications" ON applications;
DROP POLICY IF EXISTS "Users can update their own draft applications" ON applications;
DROP POLICY IF EXISTS "Admins can view all applications" ON applications;

-- ============================================================================
-- POLICY 1: Users can view their own applications
-- ============================================================================
-- Allows authenticated users to SELECT only their own application records
-- Matches by user_id from auth.users() or user_email
CREATE POLICY "Users can view their own applications"
ON applications
FOR SELECT
TO authenticated
USING (
  auth.uid() = user_id 
  OR 
  auth.jwt() ->> 'email' = user_email
);

-- ============================================================================
-- POLICY 2: Users can insert their own applications
-- ============================================================================
-- Allows authenticated users to INSERT new applications
-- Ensures user_id matches the authenticated user
CREATE POLICY "Users can insert their own applications"
ON applications
FOR INSERT
TO authenticated
WITH CHECK (
  auth.uid() = user_id
  OR
  auth.jwt() ->> 'email' = user_email
);

-- ============================================================================
-- POLICY 3: Users can update their own draft/pending applications
-- ============================================================================
-- Allows authenticated users to UPDATE only their draft or pending applications
-- Prevents modification of approved/rejected applications
CREATE POLICY "Users can update their own draft applications"
ON applications
FOR UPDATE
TO authenticated
USING (
  (auth.uid() = user_id OR auth.jwt() ->> 'email' = user_email)
  AND 
  status IN ('draft', 'pending')
)
WITH CHECK (
  (auth.uid() = user_id OR auth.jwt() ->> 'email' = user_email)
  AND
  status IN ('draft', 'pending')
);

-- ============================================================================
-- POLICY 4: Service role can do everything (for admin operations)
-- ============================================================================
-- Allows service_role to SELECT all applications (for admin dashboard)
CREATE POLICY "Admins can view all applications"
ON applications
FOR ALL
TO service_role
USING (true)
WITH CHECK (true);

-- ============================================================================
-- Grant necessary permissions
-- ============================================================================
-- Ensure authenticated users have the necessary table permissions
GRANT SELECT, INSERT, UPDATE ON applications TO authenticated;
GRANT ALL ON applications TO service_role;

-- ============================================================================
-- Verification queries (run these to test)
-- ============================================================================
-- Check if RLS is enabled:
-- SELECT tablename, rowsecurity FROM pg_tables WHERE tablename = 'applications';

-- List all policies:
-- SELECT * FROM pg_policies WHERE tablename = 'applications';

-- Test SELECT as authenticated user:
-- SELECT * FROM applications WHERE user_email = 'your-email@example.com';
