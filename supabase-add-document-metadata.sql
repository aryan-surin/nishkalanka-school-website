-- ============================================================================
-- Add Document Metadata Columns to Applications Table
-- ============================================================================
-- This migration adds columns to store document filename and size for better UX
-- Run this in Supabase SQL Editor
-- ============================================================================

-- Add columns to store document filenames
ALTER TABLE applications 
ADD COLUMN IF NOT EXISTS birth_certificate_name TEXT,
ADD COLUMN IF NOT EXISTS passport_photo_name TEXT,
ADD COLUMN IF NOT EXISTS transfer_certificate_name TEXT,
ADD COLUMN IF NOT EXISTS previous_marksheet_name TEXT;

-- Add columns to store document sizes (in bytes)
ALTER TABLE applications 
ADD COLUMN IF NOT EXISTS birth_certificate_size BIGINT,
ADD COLUMN IF NOT EXISTS passport_photo_size BIGINT,
ADD COLUMN IF NOT EXISTS transfer_certificate_size BIGINT,
ADD COLUMN IF NOT EXISTS previous_marksheet_size BIGINT;

-- Add columns to store signature paths and metadata
ALTER TABLE applications 
ADD COLUMN IF NOT EXISTS parent_signature_path TEXT,
ADD COLUMN IF NOT EXISTS parent_signature_name TEXT,
ADD COLUMN IF NOT EXISTS parent_signature_size BIGINT,
ADD COLUMN IF NOT EXISTS student_signature_path TEXT,
ADD COLUMN IF NOT EXISTS student_signature_name TEXT,
ADD COLUMN IF NOT EXISTS student_signature_size BIGINT;

-- Add helpful comments to columns
COMMENT ON COLUMN applications.birth_certificate_name IS 'Filename of uploaded birth certificate';
COMMENT ON COLUMN applications.birth_certificate_size IS 'File size in bytes of birth certificate';
COMMENT ON COLUMN applications.passport_photo_name IS 'Filename of uploaded passport photo';
COMMENT ON COLUMN applications.passport_photo_size IS 'File size in bytes of passport photo';
COMMENT ON COLUMN applications.transfer_certificate_name IS 'Filename of uploaded transfer certificate';
COMMENT ON COLUMN applications.transfer_certificate_size IS 'File size in bytes of transfer certificate';
COMMENT ON COLUMN applications.previous_marksheet_name IS 'Filename of uploaded previous marksheet';
COMMENT ON COLUMN applications.previous_marksheet_size IS 'File size in bytes of previous marksheet';
COMMENT ON COLUMN applications.parent_signature_path IS 'Storage path for parent signature image';
COMMENT ON COLUMN applications.parent_signature_name IS 'Filename of uploaded parent signature';
COMMENT ON COLUMN applications.parent_signature_size IS 'File size in bytes of parent signature';
COMMENT ON COLUMN applications.student_signature_path IS 'Storage path for student signature image';
COMMENT ON COLUMN applications.student_signature_name IS 'Filename of uploaded student signature';
COMMENT ON COLUMN applications.student_signature_size IS 'File size in bytes of student signature';

-- ============================================================================
-- Verification query
-- ============================================================================
-- Run this to verify columns were added:
-- SELECT column_name, data_type, is_nullable
-- FROM information_schema.columns
-- WHERE table_name = 'applications'
-- AND column_name LIKE '%_name' OR column_name LIKE '%_size';
