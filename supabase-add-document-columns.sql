-- ============================================================================
-- Add Document Storage Path Columns to Applications Table
-- ============================================================================
-- This migration adds columns to store document storage paths for draft persistence
-- Run this in Supabase SQL Editor
-- ============================================================================

-- Add columns to store document storage paths (not URLs, since signed URLs expire)
ALTER TABLE applications 
ADD COLUMN IF NOT EXISTS birth_certificate_path TEXT,
ADD COLUMN IF NOT EXISTS passport_photo_path TEXT,
ADD COLUMN IF NOT EXISTS transfer_certificate_path TEXT,
ADD COLUMN IF NOT EXISTS previous_marksheet_path TEXT;

-- Add helpful comments to columns
COMMENT ON COLUMN applications.birth_certificate_path IS 'Storage path for birth certificate document';
COMMENT ON COLUMN applications.passport_photo_path IS 'Storage path for passport size photo';
COMMENT ON COLUMN applications.transfer_certificate_path IS 'Storage path for transfer certificate (conditional)';
COMMENT ON COLUMN applications.previous_marksheet_path IS 'Storage path for previous class marksheet (conditional)';

-- ============================================================================
-- Verification query
-- ============================================================================
-- Run this to verify columns were added:
-- SELECT column_name, data_type, is_nullable
-- FROM information_schema.columns
-- WHERE table_name = 'applications'
-- AND column_name LIKE '%_path';
