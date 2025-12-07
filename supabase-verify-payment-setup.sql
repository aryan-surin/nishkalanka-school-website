-- Verification queries to check if payment fields are set up correctly

-- 1. Check if payment columns exist in applications table
SELECT 
    column_name, 
    data_type, 
    is_nullable,
    column_default
FROM information_schema.columns
WHERE table_name = 'applications' 
AND column_name IN (
    'payment_screenshot_path', 
    'payment_screenshot_name', 
    'payment_screenshot_size',
    'payment_amount',
    'payment_status'
)
ORDER BY column_name;

-- 2. Check if RLS policy exists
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
AND policyname = 'Users can update payment in own draft applications';

-- 3. Check if index exists
SELECT 
    indexname,
    tablename,
    indexdef
FROM pg_indexes
WHERE tablename = 'applications'
AND indexname = 'idx_applications_payment_status';

-- 4. Check sample data - see if payment fields have data
SELECT 
    id,
    form_number,
    status,
    payment_screenshot_path,
    payment_screenshot_name,
    payment_screenshot_size,
    payment_amount,
    payment_status,
    created_at
FROM applications
WHERE payment_screenshot_path IS NOT NULL
ORDER BY created_at DESC
LIMIT 5;

-- 5. Check all columns in applications table (to see full structure)
SELECT column_name, data_type, character_maximum_length, is_nullable, column_default
FROM information_schema.columns
WHERE table_name = 'applications'
ORDER BY ordinal_position;
