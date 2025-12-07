-- ============================================================================
-- ADDITIONAL PRODUCTION TABLES FOR REXYYEIGN PLATFORM
-- ============================================================================
-- This script creates additional tables needed for the full production features
-- including diaspora investment, entrepreneur profiles, vetting, and analytics

-- ============================================================================
-- ENTREPRENEUR & INVESTMENT TABLES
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
-- VETTING & GOVERNANCE TABLES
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
-- AFFILIATE & REFERRAL TABLES
-- ============================================================================

-- Affiliate referrals
create table if not exists public.affiliate_referrals (
  id uuid primary key default uuid_generate_v4(),
  referrer_id uuid references public.profiles(id) on delete cascade not null,
  referred_user_id uuid references public.profiles(id) on delete cascade not null,
  commission_earned numeric not null default 0,
  commission_rate numeric not null default 0.05, -- 5% default
  status text not null default 'pending' check (status in ('pending', 'paid', 'cancelled')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  paid_at timestamp with time zone,
  unique(referrer_id, referred_user_id)
);

-- ============================================================================
-- ANALYTICS & TRACKING TABLES
-- ============================================================================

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
  entrepreneur_id uuid references public.entrepreneur_profiles(id) on delete cascade not null,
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

-- ============================================================================
-- NOTIFICATION TABLES
-- ============================================================================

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
-- ENABLE ROW LEVEL SECURITY
-- ============================================================================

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
-- ROW LEVEL SECURITY POLICIES
-- ============================================================================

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

-- Listing views policies (public read, system insert)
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
-- INDEXES FOR PERFORMANCE
-- ============================================================================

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

create index if not exists vetting_reviews_entrepreneur_id_idx on public.vetting_reviews(entrepreneur_id);
create index if not exists vetting_reviews_milestone_id_idx on public.vetting_reviews(milestone_id);
create index if not exists vetting_reviews_reviewer_id_idx on public.vetting_reviews(reviewer_id);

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
-- TRIGGERS FOR UPDATED_AT
-- ============================================================================

create trigger entrepreneur_profiles_updated_at before update on public.entrepreneur_profiles
  for each row execute function public.handle_updated_at();

create trigger project_milestones_updated_at before update on public.project_milestones
  for each row execute function public.handle_updated_at();

create trigger investment_analytics_updated_at before update on public.investment_analytics
  for each row execute function public.handle_updated_at();

-- ============================================================================
-- FUNCTIONS FOR BUSINESS LOGIC
-- ============================================================================

-- Function to update investment analytics when a contribution is made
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

create trigger contributions_update_analytics after insert on public.contributions
  for each row execute function public.update_investment_analytics();

-- Function to update entrepreneur funding_raised when contribution is completed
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

create trigger contributions_update_funding after insert or update on public.contributions
  for each row execute function public.update_entrepreneur_funding();

-- ============================================================================
-- SETUP COMPLETE!
-- ============================================================================

-- Verify the setup by running this query:
SELECT 
  'entrepreneur_profiles' as table_name, count(*) as row_count FROM public.entrepreneur_profiles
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

-- All tables should show 0 rows (empty but created successfully)
