# Database Integration Setup

## Prerequisites
- Supabase project set up
- Environment variables configured:
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - `NEXT_PUBLIC_SUPABASE_REDIRECT_URL`

## Database Setup
1. Run the SQL scripts in `scripts/` in order:
   - `001_create_database_schema.sql`
   - `002_create_profile_trigger.sql`

2. Create storage buckets in Supabase:
   - `media` (for images and videos)

3. Configure storage policies for the `media` bucket to allow authenticated users to upload.

## Admin Setup
To create an admin user:
1. Register a new user via the app
2. Manually update their profile in Supabase to include 'admin' in the roles array

## Features Ready
- ✅ User registration with email/name authentication
- ✅ Admin login with role-based access
- ✅ File uploads (images/videos) to Supabase Storage
- ✅ Database schema for listings, media, messages, etc.