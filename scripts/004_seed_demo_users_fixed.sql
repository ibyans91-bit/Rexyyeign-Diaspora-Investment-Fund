-- Demo Users Seed Script for Rexyyeign Platform
-- Run this script in Supabase SQL Editor after creating users in Auth dashboard

-- First, create these users manually in Supabase Dashboard → Authentication → Users:
-- Email: admin@rexyyeign.sl, Password: admin123
-- Email: investor@rexyyeign.sl, Password: investor123  
-- Email: entrepreneur@rexyyeign.sl, Password: entrepreneur123
-- Email: council@rexyyeign.sl, Password: council123

-- After creating users in auth.users, get their UUIDs and update the IDs below:

-- Insert profiles for demo users (replace UUIDs with actual auth.user.id values)
INSERT INTO public.profiles (id, full_name, roles, phone, created_at, updated_at) VALUES
  (
    '00000000-0000-0000-0000-000000000001', -- Replace with actual admin UUID
    'Admin User',
    ARRAY['admin'],
    '+232 76 123 456',
    NOW(),
    NOW()
  ),
  (
    '00000000-0000-0000-0000-000000000002', -- Replace with actual investor UUID
    'Samuel Johnson',
    ARRAY['diaspora-investor'],
    '+1 555 123 4567',
    NOW(),
    NOW()
  ),
  (
    '00000000-0000-0000-0000-000000000003', -- Replace with actual entrepreneur UUID
    'Mariama Conteh',
    ARRAY['youth-entrepreneur'],
    '+232 77 987 654',
    NOW(),
    NOW()
  ),
  (
    '00000000-0000-0000-0000-000000000004', -- Replace with actual council UUID
    'Dr. Joseph Koroma',
    ARRAY['vetting-council-member'],
    '+232 76 555 777',
    NOW(),
    NOW()
  )
ON CONFLICT (id) DO UPDATE SET
  full_name = EXCLUDED.full_name,
  roles = EXCLUDED.roles,
  phone = EXCLUDED.phone,
  updated_at = NOW();

-- Verify the profiles were created
SELECT * FROM public.profiles WHERE email LIKE '%@rexyyeign.sl';

-- Instructions:
-- 1. Go to Supabase Dashboard → Authentication → Users
-- 2. Create 4 users with the emails and passwords listed above
-- 3. Copy the UUIDs from the users table
-- 4. Replace the placeholder UUIDs in this script with actual UUIDs
-- 5. Run this script in Supabase SQL Editor
-- 6. Test login with the demo credentials