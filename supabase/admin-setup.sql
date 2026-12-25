-- Assign the existing "admin" login account the admin role.
-- Run this in Supabase SQL Editor AFTER creating the admin user.
update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
where lower(email) = lower('admin@aka-logistics-korba.com');

-- Verify the admin account:
select email, raw_app_meta_data
from auth.users
where raw_app_meta_data->>'role' = 'admin';
