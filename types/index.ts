// Global type definitions for Rexyyeign platform

import type { User as SupabaseUser } from "@supabase/supabase-js"

// Enhanced User type
export interface User {
  id: string
  email: string
  full_name: string
  roles: UserRole[]
  phone?: string
  is_active: boolean
  created_at: string
  avatar_url?: string
}

// User Roles with literal types
export type UserRole =
  | "diaspora-investor"
  | "youth-entrepreneur"
  | "vetting-council-member"
  | "tenant"
  | "landlord"
  | "buyer"
  | "seller"
  | "admin"
  | "agent"
  | "job-seeker"
  | "affiliate-marketer"
  | "car-dealer"

// Listing Categories
export type ListingCategory =
  | "real_estate"
  | "car"
  | "luxury_good"
  | "job"

// Listing Status
export type ListingStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "sold"
  | "rented"

// Property Types
export type PropertyType =
  | "sale"
  | "rent"
  | "lease"

// Furnishing Status
export type FurnishingStatus =
  | "furnished"
  | "semi-furnished"
  | "unfurnished"

// Job Categories for Impact Tracking
export type JobCategory =
  | "education"
  | "health"
  | "agriculture"
  | "technology"
  | "real_estate"
  | "automobile"
  | "telecommunications"
  | "manufacturing"
  | "retail"
  | "services"
  | "finance"
  | "construction"
  | "transportation"
  | "hospitality"
  | "energy"
  | "mining"

// Job Types
export type JobType =
  | "full-time"
  | "part-time"
  | "contract"
  | "internship"

// Application Status
export type ApplicationStatus =
  | "pending"
  | "reviewed"
  | "shortlisted"
  | "rejected"
  | "accepted"

// Payment tracking methods
export type PaymentTrackingMethod =
  | "on_chain_payroll"
  | "orange_money"
  | "africell_money"
  | "bank_transfer"
  | "cash"

// Job Impact Metrics
export interface JobImpactMetrics {
  id: string
  jobId: string
  category: JobCategory
  totalInvestmentUSD: number
  fullTimeJobsCreated: number
  partTimeJobsCreated: number
  youthJobsCreated: number // Ages 18-35
  femaleJobsCreated: number
  trackingMethod: PaymentTrackingMethod
  verifiedOnChain: boolean
  monthlySalaryData: {
    month: string
    totalPayrollUSD: number
    employeeCount: number
  }[]
  createdAt: string
  lastUpdated: string
}

// Dashboard Statistics
export interface ImpactDashboardStats {
  totalJobsCreated: number
  totalInvestmentUSD: number
  jobsPer10KInvestment: number
  categoryBreakdown: {
    category: JobCategory
    jobsCreated: number
    investmentUSD: number
    percentage: number
  }[]
  monthlyTrends: {
    month: string
    jobsCreated: number
    investmentUSD: number
  }[]
  demographics: {
    youthEmployment: {
      total: number
      percentage: number
    }
    femaleEmployment: {
      total: number
      percentage: number
    }
    fullTimeVsPartTime: {
      fullTime: number
      partTime: number
    }
  }
  trackingMethods: {
    method: PaymentTrackingMethod
    count: number
    percentage: number
  }[]
}

// Public Dashboard Data
export interface PublicImpactDashboard {
  id: string
  title: string
  description: string
  lastUpdated: string
  stats: ImpactDashboardStats
  featuredProjects: {
    id: string
    title: string
    category: JobCategory
    jobsCreated: number
    investmentUSD: number
    impactScore: number
  }[]
  recentActivity: {
    id: string
      type: "job_created" | "investment_received" | "milestone_reached"
      message: string
      timestamp: string
      category: JobCategory
    }[]
}

// Payment Status
export type PaymentStatus =
  | "pending"
  | "completed"
  | "failed"
  | "refunded"

// Payment Methods
export type PaymentMethod =
  | "stripe"
  | "mtn_mobile_money"
  | "orange_money"

// Message Types
export interface Message {
  id: string
  fromId: string
  toId: string
  listingId?: string
  listingType?: ListingCategory
  subject: string
  content: string
  timestamp: Date
  read: boolean
}

// API Response Types
export interface ApiResponse<T = any> {
  data?: T
  error?: string
  message?: string
  status: number
}

export interface PaginatedResponse<T> {
  data: T[]
  count: number
  page: number
  totalPages: number
  hasMore: boolean
}

// Form Types
export interface LoginFormData {
  email: string
  password: string
}

export interface RegisterFormData {
  fullName: string
  email: string
  password: string
  phone: string
  roles: UserRole[]
}

export interface ListingFormData {
  title: string
  description: string
  priceUSD: number
  priceSLL: number
  location: string
  district: string
  category: ListingCategory
  images: File[]
  videos?: File[]
}

// Component Props
export interface BaseComponentProps {
  className?: string
  children?: React.ReactNode
}

export interface LoadingProps extends BaseComponentProps {
  isLoading: boolean
}

// Error Types
export interface AppError {
  message: string
  code?: string
  details?: any
}

// Context Types
export interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  register: (email: string, password: string, fullName: string, roles: UserRole[]) => Promise<boolean>
  loading: boolean
}

// Dashboard Types
export interface DashboardStats {
  totalListings: number
  activeListings: number
  totalMessages: number
  unreadMessages: number
  totalViews: number
  monthlyViews: number
}

// Filter Types
export interface ListingFilters {
  category?: ListingCategory
  status?: ListingStatus
  priceMin?: number
  priceMax?: number
  location?: string
  district?: string
  search?: string
  sortBy?: 'created_at' | 'price_usd' | 'title'
  sortOrder?: 'asc' | 'desc'
  page?: number
  limit?: number
}

// Supabase Types Extension
declare global {
  interface Database {
    public: {
      Tables: {
        profiles: {
          Row: {
            id: string
            full_name: string
            phone: string | null
            roles: Array<UserRole>
            affiliate_code: string | null
            referred_by_code: string | null
            created_at: string
            updated_at: string
          }
          Insert: Omit<Database['public']['Tables']['profiles']['Row'], 'id' | 'created_at' | 'updated_at'>
          Update: Partial<Database['public']['Tables']['profiles']['Row']>
        }
        listings: {
          Row: {
            id: string
            user_id: string
            category: ListingCategory
            title: string
            description: string
            price_usd: number | null
            price_sll: number | null
            location: string | null
            district: string | null
            status: ListingStatus
            is_featured: boolean
            featured_until: string | null
            property_type: string | null
            bedrooms: number | null
            bathrooms: number | null
            square_feet: number | null
            is_furnished: boolean | null
            listing_type: string | null
            make: string | null
            model: string | null
            year: number | null
            mileage: number | null
            transmission: string | null
            fuel_type: string | null
            condition: string | null
            category_type: string | null
            brand: string | null
            item_condition: string | null
            company: string | null
            job_type: string | null
            salary: string | null
            requirements: Array<string> | null
            responsibilities: Array<string> | null
            benefits: Array<string> | null
            created_at: string
            updated_at: string
          }
          Insert: Omit<Database['public']['Tables']['listings']['Row'], 'id' | 'created_at' | 'updated_at'>
          Update: Partial<Database['public']['Tables']['listings']['Row']>
        }
        messages: {
          Row: {
            id: string
            sender_id: string
            recipient_id: string
            listing_id: string | null
            subject: string | null
            content: string
            is_read: boolean
            created_at: string
          }
          Insert: Omit<Database['public']['Tables']['messages']['Row'], 'id' | 'created_at'>
          Update: Partial<Database['public']['Tables']['messages']['Row']>
        }
      }
    }
  }
}

// Utility Types
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>
export type RequiredBy<T, K extends keyof T> = T & Required<Pick<T, K>>

export { }