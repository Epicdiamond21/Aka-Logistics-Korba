-- Replace YOUR_ADMIN_USERNAME with the username you use to log in.
update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
where lower(email) = lower('YOUR_ADMIN_USERNAME@aka-logistics-korba.com');

-- Verify the admin account:
select email, raw_app_meta_data
from auth.users
where raw_app_meta_data->>'role' = 'admin';
