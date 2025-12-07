-- ============================================================================
-- COMPLETE PRODUCTION DATABASE SETUP - REXYYEIGN PLATFORM
-- ============================================================================
-- This script creates ALL tables needed for production deployment
-- Run this entire script in your Supabase SQL Editor
-- 
-- Navigate to: https://irqfrmncwyfdblfsdnij.supabase.co
-- Go to: SQL Editor → New Query
-- Copy and paste this entire file
-- Click "Run" to execute
-- ============================================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ============================================================================
-- PART 1: CORE MARKETPLACE TABLES
-- ============================================================================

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

-- ============================================================================
-- PART 2: INVESTMENT & ENTREPRENEUR TABLES
-- ============================================================================

-- Entrepreneur profiles for youth entrepreneurs seeking funding
create table if not exists public.entrepreneur_profiles (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.profiles(id) on delete cascade not null unique,
  business_name text not null,
  entrepreneur_name text not null,
  location text not null,
  district text not null,
  business_story text not null,
  funding_goal numeric not null check (funding_goal > 0),
  funding_raised numeric not null default 0 check (funding_raised >= 0),
  business_type text not null check (business_type in ('retail', 'manufacturing', 'services', 'agriculture', 'tech', 'education', 'health')),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected', 'active', 'completed')),
  smart_contract_address text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Entrepreneur updates/progress reports
create table if not exists public.entrepreneur_updates (
  id uuid primary key default uuid_generate_v4(),
  entrepreneur_id uuid references public.entrepreneur_profiles(id) on delete cascade not null,
  title text not null,
  content text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Investment contributions from diaspora investors
create table if not exists public.contributions (
  id uuid primary key default uuid_generate_v4(),
  entrepreneur_id uuid references public.entrepreneur_profiles(id) on delete cascade not null,
  supporter_id uuid references public.profiles(id) on delete cascade not null,
  amount_usd numeric not null check (amount_usd > 0),
  message text,
  status text not null default 'pending' check (status in ('pending', 'completed', 'failed', 'refunded')),
  transaction_hash text,
  blockchain_network text default 'base',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Project milestones for milestone-based funding
create table if not exists public.project_milestones (
  id uuid primary key default uuid_generate_v4(),
  entrepreneur_id uuid references public.entrepreneur_profiles(id) on delete cascade not null,
  title text not null,
  description text not null,
  amount numeric not null check (amount > 0),
  job_target integer default 0,
  verification_requirements text[] not null default array[]::text[],
  status text not null default 'pending' check (status in ('pending', 'in_progress', 'completed', 'verified', 'rejected')),
  milestone_order integer not null,
  completed_at timestamp with time zone,
  verified_at timestamp with time zone,
  verified_by uuid references public.profiles(id),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Milestone verification evidence
create table if not exists public.milestone_evidence (
  id uuid primary key default uuid_generate_v4(),
  milestone_id uuid references public.project_milestones(id) on delete cascade not null,
  evidence_type text not null check (evidence_type in ('photo', 'document', 'video', 'report', 'gps_location')),
  url text not null,
  storage_path text not null,
  description text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ============================================================================
-- PART 3: GOVERNANCE & VETTING TABLES
-- ============================================================================

-- Vetting council reviews
create table if not exists public.vetting_reviews (
  id uuid primary key default uuid_generate_v4(),
  entrepreneur_id uuid references public.entrepreneur_profiles(id) on delete cascade,
  milestone_id uuid references public.project_milestones(id) on delete cascade,
  reviewer_id uuid references public.profiles(id) on delete cascade not null,
  review_type text not null check (review_type in ('entrepreneur_application', 'milestone_verification')),
  decision text not null check (decision in ('approved', 'rejected', 'needs_revision')),
  comments text not null,
  score integer check (score >= 1 and score <= 10),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  constraint check_review_target check (
    (entrepreneur_id is not null and milestone_id is null) or
    (entrepreneur_id is null and milestone_id is not null)
  )
);

-- ============================================================================
-- PART 4: AFFILIATE & ANALYTICS TABLES
-- ============================================================================

-- Affiliate referrals
create table if not exists public.affiliate_referrals (
  id uuid primary key default uuid_generate_v4(),
  referrer_id uuid references public.profiles(id) on delete cascade not null,
  referred_user_id uuid references public.profiles(id) on delete cascade not null,
  commission_earned numeric not null default 0,
  commission_rate numeric not null default 0.05,
  status text not null default 'pending' check (status in ('pending', 'paid', 'cancelled')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  paid_at timestamp with time zone,
  unique(referrer_id, referred_user_id)
);

-- Listing views for analytics
create table if not exists public.listing_views (
  id uuid primary key default uuid_generate_v4(),
  listing_id uuid references public.listings(id) on delete cascade not null,
  viewer_id uuid references public.profiles(id) on delete set null,
  ip_address text,
  user_agent text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Investment analytics
create table if not exists public.investment_analytics (
  id uuid primary key default uuid_generate_v4(),
  entrepreneur_id uuid references public.entrepreneur_profiles(id) on delete cascade not null unique,
  total_views integer not null default 0,
  total_investors integer not null default 0,
  average_contribution numeric not null default 0,
  last_contribution_at timestamp with time zone,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- AI analysis results
create table if not exists public.ai_analyses (
  id uuid primary key default uuid_generate_v4(),
  entrepreneur_id uuid references public.entrepreneur_profiles(id) on delete cascade,
  listing_id uuid references public.listings(id) on delete cascade,
  analysis_type text not null check (analysis_type in ('risk_assessment', 'market_analysis', 'impact_prediction', 'recommendation')),
  risk_score numeric check (risk_score >= 0 and risk_score <= 100),
  market_score numeric check (market_score >= 0 and market_score <= 100),
  impact_score numeric check (impact_score >= 0 and impact_score <= 100),
  recommendation text not null check (recommendation in ('strong_buy', 'buy', 'hold', 'avoid')),
  insights jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  constraint check_analysis_target check (
    (entrepreneur_id is not null and listing_id is null) or
    (entrepreneur_id is null and listing_id is not null)
  )
);

-- User notifications
create table if not exists public.notifications (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.profiles(id) on delete cascade not null,
  type text not null check (type in ('message', 'investment', 'milestone', 'listing_approved', 'listing_rejected', 'payment', 'referral')),
  title text not null,
  content text not null,
  link text,
  is_read boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ============================================================================
-- PART 5: ENABLE ROW LEVEL SECURITY
-- ============================================================================

alter table public.profiles enable row level security;
alter table public.listings enable row level security;
alter table public.media enable row level security;
alter table public.messages enable row level security;
alter table public.job_applications enable row level security;
alter table public.payments enable row level security;
alter table public.entrepreneur_profiles enable row level security;
alter table public.entrepreneur_updates enable row level security;
alter table public.contributions enable row level security;
alter table public.project_milestones enable row level security;
alter table public.milestone_evidence enable row level security;
alter table public.vetting_reviews enable row level security;
alter table public.affiliate_referrals enable row level security;
alter table public.listing_views enable row level security;
alter table public.investment_analytics enable row level security;
alter table public.ai_analyses enable row level security;
alter table public.notifications enable row level security;

-- ============================================================================
-- PART 6: ROW LEVEL SECURITY POLICIES
-- ============================================================================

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

-- Entrepreneur profiles policies
create policy "entrepreneur_profiles_select_all" on public.entrepreneur_profiles for select using (status = 'approved' or user_id = auth.uid());
create policy "entrepreneur_profiles_insert_own" on public.entrepreneur_profiles for insert with check (auth.uid() = user_id);
create policy "entrepreneur_profiles_update_own" on public.entrepreneur_profiles for update using (auth.uid() = user_id);

-- Entrepreneur updates policies
create policy "entrepreneur_updates_select_public" on public.entrepreneur_updates for select using (
  exists (select 1 from public.entrepreneur_profiles where entrepreneur_profiles.id = entrepreneur_updates.entrepreneur_id and (entrepreneur_profiles.status = 'approved' or entrepreneur_profiles.user_id = auth.uid()))
);
create policy "entrepreneur_updates_insert_own" on public.entrepreneur_updates for insert with check (
  exists (select 1 from public.entrepreneur_profiles where entrepreneur_profiles.id = entrepreneur_updates.entrepreneur_id and entrepreneur_profiles.user_id = auth.uid())
);

-- Contributions policies
create policy "contributions_select_own" on public.contributions for select using (
  auth.uid() = supporter_id or 
  exists (select 1 from public.entrepreneur_profiles where entrepreneur_profiles.id = contributions.entrepreneur_id and entrepreneur_profiles.user_id = auth.uid())
);
create policy "contributions_insert_own" on public.contributions for insert with check (auth.uid() = supporter_id);

-- Project milestones policies
create policy "milestones_select_public" on public.project_milestones for select using (
  exists (select 1 from public.entrepreneur_profiles where entrepreneur_profiles.id = project_milestones.entrepreneur_id and (entrepreneur_profiles.status = 'approved' or entrepreneur_profiles.user_id = auth.uid()))
);
create policy "milestones_insert_own" on public.project_milestones for insert with check (
  exists (select 1 from public.entrepreneur_profiles where entrepreneur_profiles.id = project_milestones.entrepreneur_id and entrepreneur_profiles.user_id = auth.uid())
);
create policy "milestones_update_own_or_council" on public.project_milestones for update using (
  exists (select 1 from public.entrepreneur_profiles where entrepreneur_profiles.id = project_milestones.entrepreneur_id and entrepreneur_profiles.user_id = auth.uid()) or
  exists (select 1 from public.profiles where profiles.id = auth.uid() and 'vetting-council-member' = any(profiles.roles))
);

-- Milestone evidence policies
create policy "milestone_evidence_select_public" on public.milestone_evidence for select using (
  exists (
    select 1 from public.project_milestones 
    join public.entrepreneur_profiles on entrepreneur_profiles.id = project_milestones.entrepreneur_id
    where project_milestones.id = milestone_evidence.milestone_id 
    and (entrepreneur_profiles.status = 'approved' or entrepreneur_profiles.user_id = auth.uid())
  )
);
create policy "milestone_evidence_insert_own" on public.milestone_evidence for insert with check (
  exists (
    select 1 from public.project_milestones 
    join public.entrepreneur_profiles on entrepreneur_profiles.id = project_milestones.entrepreneur_id
    where project_milestones.id = milestone_evidence.milestone_id 
    and entrepreneur_profiles.user_id = auth.uid()
  )
);

-- Vetting reviews policies
create policy "vetting_reviews_select_involved" on public.vetting_reviews for select using (
  auth.uid() = reviewer_id or
  exists (select 1 from public.entrepreneur_profiles where entrepreneur_profiles.id = vetting_reviews.entrepreneur_id and entrepreneur_profiles.user_id = auth.uid()) or
  exists (select 1 from public.profiles where profiles.id = auth.uid() and 'admin' = any(profiles.roles))
);
create policy "vetting_reviews_insert_council" on public.vetting_reviews for insert with check (
  exists (select 1 from public.profiles where profiles.id = auth.uid() and ('vetting-council-member' = any(profiles.roles) or 'admin' = any(profiles.roles)))
);

-- Affiliate referrals policies
create policy "affiliate_referrals_select_own" on public.affiliate_referrals for select using (auth.uid() = referrer_id or auth.uid() = referred_user_id);
create policy "affiliate_referrals_insert_system" on public.affiliate_referrals for insert with check (auth.uid() = referrer_id);

-- Listing views policies
create policy "listing_views_select_own" on public.listing_views for select using (auth.uid() = viewer_id);
create policy "listing_views_insert_all" on public.listing_views for insert with check (true);

-- Investment analytics policies
create policy "investment_analytics_select_all" on public.investment_analytics for select using (true);

-- AI analyses policies
create policy "ai_analyses_select_all" on public.ai_analyses for select using (true);

-- Notifications policies
create policy "notifications_select_own" on public.notifications for select using (auth.uid() = user_id);
create policy "notifications_update_own" on public.notifications for update using (auth.uid() = user_id);
create policy "notifications_delete_own" on public.notifications for delete using (auth.uid() = user_id);

-- ============================================================================
-- PART 7: CREATE INDEXES FOR PERFORMANCE
-- ============================================================================

-- Core table indexes
create index if not exists listings_user_id_idx on public.listings(user_id);
create index if not exists listings_category_idx on public.listings(category);
create index if not exists listings_status_idx on public.listings(status);
create index if not exists media_listing_id_idx on public.media(listing_id);
create index if not exists messages_sender_id_idx on public.messages(sender_id);
create index if not exists messages_recipient_id_idx on public.messages(recipient_id);
create index if not exists job_applications_job_id_idx on public.job_applications(job_id);
create index if not exists job_applications_applicant_id_idx on public.job_applications(applicant_id);

-- Investment table indexes
create index if not exists entrepreneur_profiles_user_id_idx on public.entrepreneur_profiles(user_id);
create index if not exists entrepreneur_profiles_status_idx on public.entrepreneur_profiles(status);
create index if not exists entrepreneur_profiles_business_type_idx on public.entrepreneur_profiles(business_type);
create index if not exists entrepreneur_updates_entrepreneur_id_idx on public.entrepreneur_updates(entrepreneur_id);
create index if not exists contributions_entrepreneur_id_idx on public.contributions(entrepreneur_id);
create index if not exists contributions_supporter_id_idx on public.contributions(supporter_id);
create index if not exists contributions_status_idx on public.contributions(status);
create index if not exists project_milestones_entrepreneur_id_idx on public.project_milestones(entrepreneur_id);
create index if not exists project_milestones_status_idx on public.project_milestones(status);
create index if not exists milestone_evidence_milestone_id_idx on public.milestone_evidence(milestone_id);

-- Governance table indexes
create index if not exists vetting_reviews_entrepreneur_id_idx on public.vetting_reviews(entrepreneur_id);
create index if not exists vetting_reviews_milestone_id_idx on public.vetting_reviews(milestone_id);
create index if not exists vetting_reviews_reviewer_id_idx on public.vetting_reviews(reviewer_id);

-- Analytics table indexes
create index if not exists affiliate_referrals_referrer_id_idx on public.affiliate_referrals(referrer_id);
create index if not exists affiliate_referrals_referred_user_id_idx on public.affiliate_referrals(referred_user_id);
create index if not exists listing_views_listing_id_idx on public.listing_views(listing_id);
create index if not exists listing_views_viewer_id_idx on public.listing_views(viewer_id);
create index if not exists investment_analytics_entrepreneur_id_idx on public.investment_analytics(entrepreneur_id);
create index if not exists ai_analyses_entrepreneur_id_idx on public.ai_analyses(entrepreneur_id);
create index if not exists ai_analyses_listing_id_idx on public.ai_analyses(listing_id);
create index if not exists notifications_user_id_idx on public.notifications(user_id);
create index if not exists notifications_is_read_idx on public.notifications(is_read);

-- ============================================================================
-- PART 8: CREATE TRIGGER FUNCTIONS
-- ============================================================================

-- Updated_at trigger function
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc'::text, now());
  return new;
end;
$$;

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

-- Update investment analytics
create or replace function public.update_investment_analytics()
returns trigger
language plpgsql
security definer
as $$
begin
  insert into public.investment_analytics (entrepreneur_id, total_investors, average_contribution, last_contribution_at)
  values (
    new.entrepreneur_id,
    1,
    new.amount_usd,
    new.created_at
  )
  on conflict (entrepreneur_id) do update set
    total_investors = investment_analytics.total_investors + 1,
    average_contribution = (investment_analytics.average_contribution * investment_analytics.total_investors + new.amount_usd) / (investment_analytics.total_investors + 1),
    last_contribution_at = new.created_at,
    updated_at = timezone('utc'::text, now());
  
  return new;
end;
$$;

-- Update entrepreneur funding
create or replace function public.update_entrepreneur_funding()
returns trigger
language plpgsql
security definer
as $$
begin
  if new.status = 'completed' and (old.status is null or old.status != 'completed') then
    update public.entrepreneur_profiles
    set funding_raised = funding_raised + new.amount_usd
    where id = new.entrepreneur_id;
  end if;
  
  return new;
end;
$$;

-- ============================================================================
-- PART 9: CREATE TRIGGERS
-- ============================================================================

-- Updated_at triggers
create trigger profiles_updated_at before update on public.profiles
  for each row execute function public.handle_updated_at();
create trigger listings_updated_at before update on public.listings
  for each row execute function public.handle_updated_at();
create trigger job_applications_updated_at before update on public.job_applications
  for each row execute function public.handle_updated_at();
create trigger entrepreneur_profiles_updated_at before update on public.entrepreneur_profiles
  for each row execute function public.handle_updated_at();
create trigger project_milestones_updated_at before update on public.project_milestones
  for each row execute function public.handle_updated_at();
create trigger investment_analytics_updated_at before update on public.investment_analytics
  for each row execute function public.handle_updated_at();

-- Profile creation trigger
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();

-- Investment analytics triggers
create trigger contributions_update_analytics after insert on public.contributions
  for each row execute function public.update_investment_analytics();

create trigger contributions_update_funding after insert or update on public.contributions
  for each row execute function public.update_entrepreneur_funding();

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
SELECT 'payments', count(*) FROM public.payments
UNION ALL
SELECT 'entrepreneur_profiles', count(*) FROM public.entrepreneur_profiles
UNION ALL
SELECT 'entrepreneur_updates', count(*) FROM public.entrepreneur_updates
UNION ALL
SELECT 'contributions', count(*) FROM public.contributions
UNION ALL
SELECT 'project_milestones', count(*) FROM public.project_milestones
UNION ALL
SELECT 'milestone_evidence', count(*) FROM public.milestone_evidence
UNION ALL
SELECT 'vetting_reviews', count(*) FROM public.vetting_reviews
UNION ALL
SELECT 'affiliate_referrals', count(*) FROM public.affiliate_referrals
UNION ALL
SELECT 'listing_views', count(*) FROM public.listing_views
UNION ALL
SELECT 'investment_analytics', count(*) FROM public.investment_analytics
UNION ALL
SELECT 'ai_analyses', count(*) FROM public.ai_analyses
UNION ALL
SELECT 'notifications', count(*) FROM public.notifications;

-- You should see 17 tables, all with 0 rows (they're empty but created successfully)
-- 
-- ✅ PRODUCTION DATABASE IS READY!
-- 
-- Next steps:
-- 1. Create storage bucket named 'media' in Supabase Storage
-- 2. Configure storage policies (see SUPABASE_SETUP_GUIDE.md)
-- 3. Test the connection: node scripts/test-supabase-connection.js
-- 4. Start your application: npm run dev
