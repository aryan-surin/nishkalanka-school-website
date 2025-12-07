-- Add payment fields to applications table
-- This migration adds support for payment screenshot upload and tracking

-- Add payment columns
ALTER TABLE applications
ADD COLUMN IF NOT EXISTS payment_screenshot_path TEXT,
ADD COLUMN IF NOT EXISTS payment_screenshot_name TEXT,
ADD COLUMN IF NOT EXISTS payment_screenshot_size BIGINT,
ADD COLUMN IF NOT EXISTS payment_amount DECIMAL(10,2) DEFAULT 300.00,
ADD COLUMN IF NOT EXISTS payment_status TEXT DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'verified', 'failed'));

-- Add comment for documentation
COMMENT ON COLUMN applications.payment_screenshot_path IS 'Storage path for payment screenshot in Supabase Storage';
COMMENT ON COLUMN applications.payment_screenshot_name IS 'Original filename of payment screenshot';
COMMENT ON COLUMN applications.payment_screenshot_size IS 'File size in bytes';
COMMENT ON COLUMN applications.payment_amount IS 'Application fee amount in INR';
COMMENT ON COLUMN applications.payment_status IS 'Payment verification status: pending (not uploaded), paid (screenshot uploaded), verified (admin confirmed), failed (rejected)';

-- Drop existing policy if it exists (to avoid conflicts)
DROP POLICY IF EXISTS "Users can update payment in own draft applications" ON applications;

-- Create RLS policy to allow users to update their own payment details
-- Users can update payment fields in their draft applications
CREATE POLICY "Users can update payment in own draft applications"
ON applications
FOR UPDATE
USING (auth.uid() = user_id AND status = 'draft')
WITH CHECK (auth.uid() = user_id AND status = 'draft');

-- Create index for faster payment status queries
CREATE INDEX IF NOT EXISTS idx_applications_payment_status 
ON applications(payment_status);

-- Update existing records to set default payment amount
UPDATE applications 
SET payment_amount = 300.00 
WHERE payment_amount IS NULL;
