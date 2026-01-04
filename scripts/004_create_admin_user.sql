-- This script is a template for creating an admin user
-- To create an admin user:
-- 1. First sign up normally through the app at /auth/signup
-- 2. Confirm your email
-- 3. Then run this query with your actual user ID to grant admin privileges

-- Example:
-- UPDATE auth.users 
-- SET raw_user_meta_data = jsonb_set(
--   COALESCE(raw_user_meta_data, '{}'::jsonb),
--   '{is_admin}',
--   'true'::jsonb
-- )
-- WHERE email = 'your-admin-email@example.com';

-- Note: Replace 'your-admin-email@example.com' with your actual admin email
-- This gives the user admin privileges to access /admin dashboard
