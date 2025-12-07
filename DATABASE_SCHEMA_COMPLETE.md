# 🗄️ Complete Database Schema for Production

## Overview

This document outlines all database tables required for the **Rexyyeign Platform** production deployment. The platform supports:

1. **Marketplace Features** - Real estate, cars, luxury goods, jobs
2. **Diaspora Investment Platform** - Youth entrepreneur funding
3. **Milestone-Based Funding** - Smart contract escrow with verification
4. **Vetting Council** - Community governance and verification
5. **Affiliate Marketing** - Referral system
6. **Analytics & AI** - Investment intelligence and recommendations

---

## 📊 Complete Table List

### Core Tables (Basic Schema)
1. **profiles** - User profiles extending auth.users
2. **listings** - Marketplace listings (all categories)
3. **media** - Images and videos for listings
4. **messages** - User-to-user messaging
5. **job_applications** - Job application tracking
6. **payments** - Payment records for featured listings

### Investment & Entrepreneur Tables (Additional)
7. **entrepreneur_profiles** - Youth entrepreneur business profiles
8. **entrepreneur_updates** - Progress updates from entrepreneurs
9. **contributions** - Investment contributions from diaspora
10. **project_milestones** - Milestone-based funding goals
11. **milestone_evidence** - Verification evidence for milestones

### Governance & Vetting Tables
12. **vetting_reviews** - Council reviews for entrepreneurs and milestones

### Affiliate & Referral Tables
13. **affiliate_referrals** - Referral tracking and commissions

### Analytics & Tracking Tables
14. **listing_views** - View tracking for analytics
15. **investment_analytics** - Investment performance metrics
16. **ai_analyses** - AI-powered analysis results

### Notification Tables
17. **notifications** - User notifications

---

## 🚀 Setup Instructions

### Option 1: Run All-in-One Script (Recommended)

Run the complete setup script that includes all tables:

```sql
-- In Supabase SQL Editor, run:
scripts/000_complete_setup.sql
-- Then run:
scripts/003_additional_production_tables.sql
```

### Option 2: Run Individual Scripts

Run scripts in this order:

1. `scripts/001_create_database_schema.sql` - Core tables
2. `scripts/002_create_profile_trigger.sql` - Profile automation
3. `scripts/003_additional_production_tables.sql` - Investment & analytics tables

---

## 📋 Detailed Table Descriptions

### 1. profiles
**Purpose**: User profiles with role-based access

**Key Fields**:
- `id` - UUID, links to auth.users
- `full_name` - User's full name
- `phone` - Contact number
- `roles` - Array of roles (diaspora-investor, youth-entrepreneur, etc.)
- `affiliate_code` - Unique referral code
- `referred_by_code` - Referrer's code

**Roles Supported**:
- `diaspora-investor` - Diaspora investors
- `youth-entrepreneur` - Local entrepreneurs
- `vetting-council-member` - Governance members
- `tenant`, `landlord`, `buyer`, `seller` - Marketplace users
- `admin`, `agent` - Platform administrators
- `job-seeker`, `affiliate-marketer`, `car-dealer` - Specialized roles

---

### 2. listings
**Purpose**: All marketplace listings (real estate, cars, luxury goods, jobs)

**Key Fields**:
- `category` - real_estate, car, luxury_good, job
- `status` - pending, approved, rejected, sold, rented
- `is_featured` - Premium listing flag
- Category-specific fields (bedrooms, make/model, company, etc.)

---

### 3. entrepreneur_profiles
**Purpose**: Business profiles for youth entrepreneurs seeking funding

**Key Fields**:
- `business_name` - Business name
- `funding_goal` - Total funding needed (USDC)
- `funding_raised` - Amount raised so far
- `business_type` - retail, manufacturing, services, agriculture, tech, education, health
- `smart_contract_address` - Blockchain escrow contract
- `status` - pending, approved, rejected, active, completed

---

### 4. contributions
**Purpose**: Investment contributions from diaspora investors

**Key Fields**:
- `entrepreneur_id` - Links to entrepreneur_profiles
- `supporter_id` - Investor's profile ID
- `amount_usd` - Investment amount in USDC
- `transaction_hash` - Blockchain transaction hash
- `blockchain_network` - Network used (default: base)
- `status` - pending, completed, failed, refunded

---

### 5. project_milestones
**Purpose**: Milestone-based funding with verification requirements

**Key Fields**:
- `entrepreneur_id` - Links to entrepreneur
- `title` - Milestone name
- `amount` - Funding amount for this milestone
- `job_target` - Number of jobs to create
- `verification_requirements` - Array of required evidence types
- `status` - pending, in_progress, completed, verified, rejected
- `verified_by` - Vetting council member who verified

---

### 6. milestone_evidence
**Purpose**: Evidence submitted for milestone verification

**Key Fields**:
- `milestone_id` - Links to project_milestones
- `evidence_type` - photo, document, video, report, gps_location
- `url` - Public URL to evidence
- `storage_path` - Supabase storage path

---

### 7. vetting_reviews
**Purpose**: Vetting council reviews for entrepreneurs and milestones

**Key Fields**:
- `entrepreneur_id` OR `milestone_id` - What's being reviewed
- `reviewer_id` - Council member
- `review_type` - entrepreneur_application, milestone_verification
- `decision` - approved, rejected, needs_revision
- `score` - 1-10 rating
- `comments` - Review feedback

---

### 8. affiliate_referrals
**Purpose**: Track referrals and commission payments

**Key Fields**:
- `referrer_id` - Person who referred
- `referred_user_id` - New user
- `commission_earned` - Amount earned
- `commission_rate` - Percentage rate (default 5%)
- `status` - pending, paid, cancelled

---

### 9. listing_views
**Purpose**: Track listing views for analytics

**Key Fields**:
- `listing_id` - Listing being viewed
- `viewer_id` - User who viewed (nullable for anonymous)
- `ip_address` - For analytics
- `user_agent` - Browser info

---

### 10. investment_analytics
**Purpose**: Aggregated investment metrics per entrepreneur

**Key Fields**:
- `entrepreneur_id` - Entrepreneur profile
- `total_views` - Total profile views
- `total_investors` - Number of unique investors
- `average_contribution` - Average investment amount
- `last_contribution_at` - Most recent investment

---

### 11. ai_analyses
**Purpose**: AI-powered analysis results for investments and listings

**Key Fields**:
- `entrepreneur_id` OR `listing_id` - What was analyzed
- `analysis_type` - risk_assessment, market_analysis, impact_prediction, recommendation
- `risk_score` - 0-100 risk rating
- `market_score` - 0-100 market potential
- `impact_score` - 0-100 social impact
- `recommendation` - strong_buy, buy, hold, avoid
- `insights` - JSON with detailed analysis

---

### 12. notifications
**Purpose**: User notifications for all platform events

**Key Fields**:
- `user_id` - Recipient
- `type` - message, investment, milestone, listing_approved, etc.
- `title` - Notification title
- `content` - Notification body
- `link` - Deep link to relevant page
- `is_read` - Read status

---

## 🔐 Security Features

All tables have:
- ✅ **Row Level Security (RLS)** enabled
- ✅ **Granular access policies** based on user roles
- ✅ **Automatic timestamps** (created_at, updated_at)
- ✅ **Foreign key constraints** for data integrity
- ✅ **Check constraints** for data validation

---

## ⚡ Performance Optimizations

- ✅ **Indexes** on all foreign keys
- ✅ **Indexes** on frequently queried fields (status, category, etc.)
- ✅ **Composite indexes** for complex queries
- ✅ **Triggers** for automatic data updates

---

## 🔄 Automated Triggers

1. **Profile Creation** - Auto-create profile on user signup
2. **Timestamp Updates** - Auto-update `updated_at` on changes
3. **Investment Analytics** - Auto-update metrics on new contributions
4. **Funding Updates** - Auto-update `funding_raised` on completed contributions

---

## 📈 Business Logic Functions

### update_investment_analytics()
Automatically updates investment metrics when a contribution is made:
- Increments total_investors
- Recalculates average_contribution
- Updates last_contribution_at

### update_entrepreneur_funding()
Automatically updates entrepreneur's funding_raised when contribution is completed:
- Only triggers on status change to 'completed'
- Prevents double-counting

---

## 🧪 Testing the Schema

After running all scripts, verify with:

```sql
-- Check all tables exist
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
ORDER BY table_name;

-- Check row counts (should all be 0 initially)
SELECT 
  'profiles' as table_name, count(*) FROM public.profiles
UNION ALL
SELECT 'listings', count(*) FROM public.listings
UNION ALL
SELECT 'entrepreneur_profiles', count(*) FROM public.entrepreneur_profiles
UNION ALL
SELECT 'contributions', count(*) FROM public.contributions
-- ... etc
```

---

## 📊 Expected Table Count

**Total Tables**: 17

- Core Marketplace: 6 tables
- Investment Platform: 5 tables
- Governance: 1 table
- Affiliate: 1 table
- Analytics: 3 tables
- Notifications: 1 table

---

## 🚨 Important Notes

1. **Run scripts in order** - Dependencies must be created first
2. **Storage bucket** - Create `media` bucket separately in Supabase Storage
3. **Environment variables** - Already configured in `.env.local`
4. **Smart contracts** - Addresses stored in `entrepreneur_profiles.smart_contract_address`
5. **Blockchain** - Using Base network for low-cost USDC transactions

---

## 📚 Related Documentation

- `SUPABASE_SETUP_GUIDE.md` - Step-by-step setup instructions
- `DATABASE_INTEGRATION.md` - Integration overview
- `scripts/000_complete_setup.sql` - Core tables SQL
- `scripts/003_additional_production_tables.sql` - Investment tables SQL

---

**Your production database schema is now complete!** 🎉

All tables needed for:
- ✅ Marketplace (real estate, cars, luxury goods, jobs)
- ✅ Diaspora investment platform
- ✅ Milestone-based funding
- ✅ Vetting and governance
- ✅ Affiliate marketing
- ✅ Analytics and AI
- ✅ User notifications

Run the SQL scripts in your Supabase Dashboard to create all tables!
