-- ============================================================================
-- COMPLETE SUPABASE SETUP SCRIPT
-- Run this entire script in your Supabase SQL Editor
-- ============================================================================

-- This combines all migration scripts into one for easy setup
-- Navigate to: https://irqfrmncwyfdblfsdnij.supabase.co
-- Go to: SQL Editor → New Query
-- Copy and paste this entire file
-- Click "Run" to execute

-- ============================================================================
-- PART 1: DATABASE SCHEMA (from 001_create_database_schema.sql)
-- ============================================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Create profiles table (extends auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  phone text,
  roles text[] not null default array['buyer']::text[],
  affiliate_code text unique,
  referred_by_code text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create listings table
create table if not exists public.listings (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.profiles(id) on delete cascade not null,
  category text not null check (category in ('real_estate', 'car', 'luxury_good', 'job')),
  title text not null,
  description text not null,
  price_usd numeric,
  price_sll numeric,
  location text,
  district text,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected', 'sold', 'rented')),
  is_featured boolean default false,
  featured_until timestamp with time zone,
  
  -- Real Estate specific
  property_type text,
  bedrooms integer,
  bathrooms integer,
  square_feet integer,
  is_furnished boolean,
  listing_type text,
  
  -- Car specific
  make text,
  model text,
  year integer,
  mileage integer,
  transmission text,
  fuel_type text,
  condition text,
  
  -- Luxury Good specific
  category_type text,
  brand text,
  item_condition text,
  
  -- Job specific
  company text,
  job_type text,
  salary text,
  requirements text[],
  responsibilities text[],
  benefits text[],
  
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create media table for listing images/videos
create table if not exists public.media (
  id uuid primary key default uuid_generate_v4(),
  listing_id uuid references public.listings(id) on delete cascade not null,
  type text not null check (type in ('image', 'video')),
  url text not null,
  storage_path text not null,
  is_primary boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create messages table
create table if not exists public.messages (
  id uuid primary key default uuid_generate_v4(),
  sender_id uuid references public.profiles(id) on delete cascade not null,
  recipient_id uuid references public.profiles(id) on delete cascade not null,
  listing_id uuid references public.listings(id) on delete set null,
  subject text,
  content text not null,
  is_read boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create job_applications table
create table if not exists public.job_applications (
  id uuid primary key default uuid_generate_v4(),
  job_id uuid references public.listings(id) on delete cascade not null,
  applicant_id uuid references public.profiles(id) on delete cascade not null,
  cover_letter text,
  resume_url text,
  status text not null default 'pending' check (status in ('pending', 'reviewed', 'shortlisted', 'rejected', 'accepted')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(job_id, applicant_id)
);

-- Create payments table for featured listings
create table if not exists public.payments (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.profiles(id) on delete cascade not null,
  listing_id uuid references public.listings(id) on delete set null,
  amount_usd numeric not null,
  amount_sll numeric not null,
  payment_method text not null check (payment_method in ('stripe', 'mtn_mobile_money', 'orange_money')),
  status text not null default 'pending' check (status in ('pending', 'completed', 'failed', 'refunded')),
  transaction_id text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security
alter table public.profiles enable row level security;
alter table public.listings enable row level security;
alter table public.media enable row level security;
alter table public.messages enable row level security;
alter table public.job_applications enable row level security;
alter table public.payments enable row level security;

-- Profiles policies
create policy "profiles_select_all" on public.profiles for select using (true);
create policy "profiles_insert_own" on public.profiles for insert with check (auth.uid() = id);
create policy "profiles_update_own" on public.profiles for update using (auth.uid() = id);
create policy "profiles_delete_own" on public.profiles for delete using (auth.uid() = id);

-- Listings policies
create policy "listings_select_approved" on public.listings for select using (status = 'approved' or user_id = auth.uid());
create policy "listings_insert_own" on public.listings for insert with check (auth.uid() = user_id);
create policy "listings_update_own" on public.listings for update using (auth.uid() = user_id);
create policy "listings_delete_own" on public.listings for delete using (auth.uid() = user_id);

-- Media policies
create policy "media_select_public" on public.media for select using (
  exists (select 1 from public.listings where listings.id = media.listing_id and (listings.status = 'approved' or listings.user_id = auth.uid()))
);
create policy "media_insert_own" on public.media for insert with check (
  exists (select 1 from public.listings where listings.id = media.listing_id and listings.user_id = auth.uid())
);
create policy "media_delete_own" on public.media for delete using (
  exists (select 1 from public.listings where listings.id = media.listing_id and listings.user_id = auth.uid())
);

-- Messages policies
create policy "messages_select_own" on public.messages for select using (auth.uid() = sender_id or auth.uid() = recipient_id);
create policy "messages_insert_own" on public.messages for insert with check (auth.uid() = sender_id);
create policy "messages_update_recipient" on public.messages for update using (auth.uid() = recipient_id);
create policy "messages_delete_own" on public.messages for delete using (auth.uid() = sender_id);

-- Job applications policies
create policy "applications_select_own_or_employer" on public.job_applications for select using (
  auth.uid() = applicant_id or 
  exists (select 1 from public.listings where listings.id = job_applications.job_id and listings.user_id = auth.uid())
);
create policy "applications_insert_own" on public.job_applications for insert with check (auth.uid() = applicant_id);
create policy "applications_update_employer" on public.job_applications for update using (
  exists (select 1 from public.listings where listings.id = job_applications.job_id and listings.user_id = auth.uid())
);

-- Payments policies
create policy "payments_select_own" on public.payments for select using (auth.uid() = user_id);
create policy "payments_insert_own" on public.payments for insert with check (auth.uid() = user_id);

-- Create indexes for better performance
create index if not exists listings_user_id_idx on public.listings(user_id);
create index if not exists listings_category_idx on public.listings(category);
create index if not exists listings_status_idx on public.listings(status);
create index if not exists media_listing_id_idx on public.media(listing_id);
create index if not exists messages_sender_id_idx on public.messages(sender_id);
create index if not exists messages_recipient_id_idx on public.messages(recipient_id);
create index if not exists job_applications_job_id_idx on public.job_applications(job_id);
create index if not exists job_applications_applicant_id_idx on public.job_applications(applicant_id);

-- Create updated_at trigger function
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc'::text, now());
  return new;
end;
$$;

-- Create triggers for updated_at
create trigger profiles_updated_at before update on public.profiles
  for each row execute function public.handle_updated_at();
create trigger listings_updated_at before update on public.listings
  for each row execute function public.handle_updated_at();
create trigger job_applications_updated_at before update on public.job_applications
  for each row execute function public.handle_updated_at();

-- ============================================================================
-- PART 2: PROFILE TRIGGER (from 002_create_profile_trigger.sql)
-- ============================================================================

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, phone, roles)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', 'User'),
    coalesce(new.raw_user_meta_data ->> 'phone', null),
    coalesce(
      array(select jsonb_array_elements_text(new.raw_user_meta_data -> 'roles')),
      array['buyer']::text[]
    )
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();

-- ============================================================================
-- SETUP COMPLETE!
-- ============================================================================

-- Verify the setup by running this query:
SELECT 
  'profiles' as table_name, count(*) as row_count FROM public.profiles
UNION ALL
SELECT 'listings', count(*) FROM public.listings
UNION ALL
SELECT 'media', count(*) FROM public.media
UNION ALL
SELECT 'messages', count(*) FROM public.messages
UNION ALL
SELECT 'job_applications', count(*) FROM public.job_applications
UNION ALL
SELECT 'payments', count(*) FROM public.payments;

-- You should see all tables with 0 rows (they're empty but created successfully)
