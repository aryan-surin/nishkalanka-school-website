-- ============================================================
-- ADMISSION FORM SUBMISSION FIX
-- ============================================================
-- Purpose: Allow applications to transition to 'submitted' status
-- This script fixes the RLS policy that was blocking submissions
-- 
-- Run this SQL in your Supabase SQL Editor
-- ============================================================

-- Step 1: Add submitted_at column if it doesn't exist
ALTER TABLE applications 
ADD COLUMN IF NOT EXISTS submitted_at TIMESTAMPTZ;

-- Step 2: Drop the old restrictive RLS policy
DROP POLICY IF EXISTS "Users can update their own draft applications" ON applications;

-- Step 3: Create new policy that allows submitted status
CREATE POLICY "Users can update and submit applications" ON applications
FOR UPDATE TO authenticated
USING (
  -- User can update if they own the application (either by user_id or email)
  (auth.uid() = user_id OR auth.jwt() ->> 'email' = email) 
  AND status IN ('draft', 'pending')
)
WITH CHECK (
  -- Allow the application to be updated to draft, pending, or submitted
  (auth.uid() = user_id OR auth.jwt() ->> 'email' = email) 
  AND status IN ('draft', 'pending', 'submitted')
);

-- Step 4: Verify the policy was created successfully
SELECT 
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd,
  qual,
  with_check
FROM pg_policies 
WHERE tablename = 'applications' 
  AND policyname = 'Users can update and submit applications';

-- ============================================================
-- VERIFICATION CHECKLIST
-- ============================================================
-- After running this script:
-- 1. ✅ Check that submitted_at column exists in applications table
-- 2. ✅ Verify the new RLS policy appears in the results
-- 3. ✅ Test submitting an application (should get 200 OK, not 403)
-- 4. ✅ Check that submitted_at timestamp is populated after submission
-- ============================================================
