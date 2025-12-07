# 🚀 Supabase Setup Guide

## ✅ Current Status

Your Supabase credentials are configured correctly in `.env.local`:
- ✅ Connection to Supabase is working
- ⚠️ Database tables need to be created
- ⚠️ Storage bucket needs to be configured

---

## 📋 Step-by-Step Setup Instructions

### Step 1: Create Database Schema

1. **Open your Supabase Dashboard**
   - Go to: https://irqfrmncwyfdblfsdnij.supabase.co
   - Navigate to **SQL Editor** in the left sidebar

2. **Run the first migration script**
   - Click **"New Query"**
   - Copy the entire contents of `scripts/001_create_database_schema.sql`
   - Paste into the SQL editor
   - Click **"Run"** or press `Ctrl+Enter`
   - ✅ This creates all tables, indexes, and Row Level Security policies

3. **Run the second migration script**
   - Click **"New Query"** again
   - Copy the entire contents of `scripts/002_create_profile_trigger.sql`
   - Paste into the SQL editor
   - Click **"Run"**
   - ✅ This creates the automatic profile creation trigger

### Step 2: Configure Storage

1. **Create the media bucket**
   - Navigate to **Storage** in the left sidebar
   - Click **"New bucket"**
   - Name: `media`
   - Public bucket: **No** (keep it private)
   - Click **"Create bucket"**

2. **Set up storage policies**
   - Click on the `media` bucket
   - Go to **"Policies"** tab
   - Click **"New Policy"**
   
   **Policy 1: Allow authenticated uploads**
   ```sql
   CREATE POLICY "Authenticated users can upload media"
   ON storage.objects FOR INSERT
   TO authenticated
   WITH CHECK (bucket_id = 'media');
   ```

   **Policy 2: Allow public reads**
   ```sql
   CREATE POLICY "Public can view media"
   ON storage.objects FOR SELECT
   TO public
   USING (bucket_id = 'media');
   ```

   **Policy 3: Allow users to delete their own media**
   ```sql
   CREATE POLICY "Users can delete their own media"
   ON storage.objects FOR DELETE
   TO authenticated
   USING (bucket_id = 'media' AND auth.uid()::text = (storage.foldername(name))[1]);
   ```

### Step 3: Verify Setup

Run the test script to verify everything is working:

```bash
node scripts/test-supabase-connection.js
```

You should see:
```
✅ Connection successful!
✅ Table 'profiles' exists
✅ Table 'listings' exists
✅ Table 'media' exists
✅ Table 'messages' exists
✅ Table 'job_applications' exists
✅ Table 'payments' exists
```

### Step 4: Create Admin User (Optional)

1. **Register a user through your app**
   - Start your development server: `npm run dev`
   - Go to the registration page
   - Create an account

2. **Make the user an admin**
   - Go to Supabase Dashboard → **Table Editor**
   - Select the `profiles` table
   - Find your user
   - Edit the `roles` column
   - Change from `["buyer"]` to `["buyer", "admin"]`
   - Save

---

## 🗄️ Database Schema Overview

Your database includes the following tables:

### Core Tables
- **profiles** - User profiles (extends auth.users)
- **listings** - Marketplace listings (real estate, cars, luxury goods, jobs)
- **media** - Images and videos for listings
- **messages** - User-to-user messaging
- **job_applications** - Job application tracking
- **payments** - Payment records for featured listings

### Features
- ✅ Row Level Security (RLS) enabled on all tables
- ✅ Automatic profile creation on user signup
- ✅ Automatic timestamp updates
- ✅ Optimized indexes for performance
- ✅ Referential integrity with foreign keys

---

## 🔐 Environment Variables

Your `.env.local` is already configured with:

```env
NEXT_PUBLIC_SUPABASE_URL=https://irqfrmncwyfdblfsdnij.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
NEXT_PUBLIC_PRIVY_APP_ID=cmitlnhue002pjs0cyk1t9aa5
```

---

## 🧪 Testing the Integration

After setup, test these features:

1. **User Registration**
   ```bash
   npm run dev
   # Navigate to /register and create an account
   ```

2. **File Upload**
   - Create a listing with images
   - Verify files appear in Storage → media bucket

3. **Database Queries**
   - Check that listings appear correctly
   - Verify RLS policies work (users can only edit their own content)

---

## 🆘 Troubleshooting

### "Table does not exist" error
- ✅ Run the migration scripts in Supabase SQL Editor

### "Permission denied" error
- ✅ Check Row Level Security policies
- ✅ Ensure user is authenticated

### File upload fails
- ✅ Verify `media` bucket exists
- ✅ Check storage policies are configured
- ✅ Ensure user is authenticated

### Connection fails
- ✅ Verify environment variables are correct
- ✅ Check Supabase project is active
- ✅ Restart development server after changing .env.local

---

## 📚 Additional Resources

- [Supabase Documentation](https://supabase.com/docs)
- [Row Level Security Guide](https://supabase.com/docs/guides/auth/row-level-security)
- [Storage Guide](https://supabase.com/docs/guides/storage)

---

## ✨ Next Steps

Once setup is complete:

1. ✅ Run `npm run dev` to start the development server
2. ✅ Test user registration and authentication
3. ✅ Create sample listings
4. ✅ Test file uploads
5. ✅ Verify messaging functionality

**Your Supabase backend is ready to power your application!** 🎉
