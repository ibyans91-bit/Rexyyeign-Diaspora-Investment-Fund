-- Seed demo users for Supabase Auth
-- Note: This script needs to be run with proper admin privileges

-- Insert demo users into auth.users (this requires admin access)
-- You'll need to create these users manually in the Supabase dashboard first

-- After creating users in auth.users, insert their profiles
INSERT INTO public.profiles (id, full_name, roles, phone, created_at, updated_at) VALUES
  -- Admin user (replace UUID with actual auth.user.id)
  ('admin-uuid-here', 'Admin User', ARRAY['admin'], '+232 76 123 456', NOW(), NOW()),
  
  -- Diaspora Investor
  ('investor-uuid-here', 'Samuel Johnson', ARRAY['diaspora-investor'], '+1 555 123 4567', NOW(), NOW()),
  
  -- Youth Entrepreneur  
  ('entrepreneur-uuid-here', 'Mariama Conteh', ARRAY['youth-entrepreneur'], '+232 77 987 654', NOW(), NOW()),
  
  -- Vetting Council Member
  ('council-uuid-here', 'Dr. Joseph Koroma', ARRAY['vetting-council-member'], '+232 76 555 777', NOW(), NOW());

-- Note: Replace the UUIDs with actual user IDs from auth.users table
-- Or create users via Supabase Dashboard → Authentication → Users