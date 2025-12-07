// Lazy loaded components for better performance
import dynamic from 'next/dynamic'

// Heavy components that should be code-split
export const LazyAIDashboard = dynamic(
  () => import('@/components/ai/ai-dashboard').then(mod => ({ default: mod.AIDashboard })),
  { 
    loading: () => <div className="animate-pulse bg-muted h-64 rounded-lg" />,
    ssr: false 
  }
)

export const LazyRealEstateCard = dynamic(
  () => import('@/components/real-estate-card').then(mod => ({ default: mod.RealEstateCard })),
  { 
    loading: () => <div className="animate-pulse bg-muted h-48 rounded-lg" />,
    ssr: false 
  }
)

export const LazyCarCard = dynamic(
  () => import('@/components/car-card').then(mod => ({ default: mod.CarCard })),
  { 
    loading: () => <div className="animate-pulse bg-muted h-48 rounded-lg" />,
    ssr: false 
  }
)

export const LazyLuxuryGoodCard = dynamic(
  () => import('@/components/luxury-good-card').then(mod => ({ default: mod.LuxuryGoodCard })),
  { 
    loading: () => <div className="animate-pulse bg-muted h-48 rounded-lg" />,
    ssr: false 
  }
)

export const LazyJobCard = dynamic(
  () => import('@/components/job-card').then(mod => ({ default: mod.JobCard })),
  { 
    loading: () => <div className="animate-pulse bg-muted h-48 rounded-lg" />,
    ssr: false 
  }
)

export const LazyEntrepreneurCard = dynamic(
  () => import('@/components/entrepreneur-card').then(mod => ({ default: mod.EntrepreneurCard })),
  { 
    loading: () => <div className="animate-pulse bg-muted h-48 rounded-lg" />,
    ssr: false 
  }
)

// Chart components (heavy)
export const LazyInvestmentChart = dynamic(
  () => import('@/components/charts/investment-chart').then(mod => ({ default: mod.InvestmentChart })),
  { 
    loading: () => <div className="animate-pulse bg-muted h-64 rounded-lg" />,
    ssr: false 
  }
)

export const LazyMarketTrendsChart = dynamic(
  () => import('@/components/charts/market-trends').then(mod => ({ default: mod.MarketTrendsChart })),
  { 
    loading: () => <div className="animate-pulse bg-muted h-64 rounded-lg" />,
    ssr: false 
  }
)

// Modal components
export const LazyInvestmentModal = dynamic(
  () => import('@/components/investment-modal').then(mod => ({ default: mod.InvestmentModal })),
  { 
    loading: () => null,
    ssr: false 
  }
)

export const LazyContributionModal = dynamic(
  () => import('@/components/contribution-modal').then(mod => ({ default: mod.ContributionModal })),
  { 
    loading: () => null,
    ssr: false 
  }
)

export const LazyPaymentModal = dynamic(
  () => import('@/components/payment-modal').then(mod => ({ default: mod.PaymentModal })),
  { 
    loading: () => null,
    ssr: false 
  }
)