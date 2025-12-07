import type { JobCategory, PaymentTrackingMethod, JobImpactMetrics, ImpactDashboardStats, PublicImpactDashboard } from '@/types'

// Mock data for job impact tracking across different categories
export const mockJobImpactData: JobImpactMetrics[] = [
  // Education Sector
  {
    id: 'edu-001',
    jobId: 'job-edu-001',
    category: 'education',
    totalInvestmentUSD: 150000,
    fullTimeJobsCreated: 12,
    partTimeJobsCreated: 8,
    youthJobsCreated: 15,
    femaleJobsCreated: 10,
    trackingMethod: 'on_chain_payroll',
    verifiedOnChain: true,
    monthlySalaryData: [
      { month: '2024-01', totalPayrollUSD: 12000, employeeCount: 20 },
      { month: '2024-02', totalPayrollUSD: 12500, employeeCount: 20 },
      { month: '2024-03', totalPayrollUSD: 13000, employeeCount: 20 },
    ],
    createdAt: '2024-01-15T00:00:00Z',
    lastUpdated: '2024-03-15T00:00:00Z'
  },
  {
    id: 'edu-002',
    jobId: 'job-edu-002',
    category: 'education',
    totalInvestmentUSD: 75000,
    fullTimeJobsCreated: 6,
    partTimeJobsCreated: 4,
    youthJobsCreated: 7,
    femaleJobsCreated: 5,
    trackingMethod: 'orange_money',
    verifiedOnChain: false,
    monthlySalaryData: [
      { month: '2024-02', totalPayrollUSD: 6000, employeeCount: 10 },
      { month: '2024-03', totalPayrollUSD: 6500, employeeCount: 10 },
    ],
    createdAt: '2024-02-01T00:00:00Z',
    lastUpdated: '2024-03-01T00:00:00Z'
  },
  
  // Health Sector
  {
    id: 'health-001',
    jobId: 'job-health-001',
    category: 'health',
    totalInvestmentUSD: 200000,
    fullTimeJobsCreated: 15,
    partTimeJobsCreated: 10,
    youthJobsCreated: 12,
    femaleJobsCreated: 18,
    trackingMethod: 'on_chain_payroll',
    verifiedOnChain: true,
    monthlySalaryData: [
      { month: '2024-01', totalPayrollUSD: 18000, employeeCount: 25 },
      { month: '2024-02', totalPayrollUSD: 18500, employeeCount: 25 },
      { month: '2024-03', totalPayrollUSD: 19000, employeeCount: 25 },
    ],
    createdAt: '2024-01-10T00:00:00Z',
    lastUpdated: '2024-03-10T00:00:00Z'
  },
  
  // Agriculture Sector
  {
    id: 'agric-001',
    jobId: 'job-agric-001',
    category: 'agriculture',
    totalInvestmentUSD: 120000,
    fullTimeJobsCreated: 20,
    partTimeJobsCreated: 15,
    youthJobsCreated: 25,
    femaleJobsCreated: 12,
    trackingMethod: 'africell_money',
    verifiedOnChain: false,
    monthlySalaryData: [
      { month: '2024-01', totalPayrollUSD: 10000, employeeCount: 35 },
      { month: '2024-02', totalPayrollUSD: 10500, employeeCount: 35 },
      { month: '2024-03', totalPayrollUSD: 11000, employeeCount: 35 },
    ],
    createdAt: '2024-01-20T00:00:00Z',
    lastUpdated: '2024-03-20T00:00:00Z'
  },
  {
    id: 'agric-002',
    jobId: 'job-agric-002',
    category: 'agriculture',
    totalInvestmentUSD: 80000,
    fullTimeJobsCreated: 10,
    partTimeJobsCreated: 8,
    youthJobsCreated: 15,
    femaleJobsCreated: 8,
    trackingMethod: 'bank_transfer',
    verifiedOnChain: false,
    monthlySalaryData: [
      { month: '2024-02', totalPayrollUSD: 7000, employeeCount: 18 },
      { month: '2024-03', totalPayrollUSD: 7200, employeeCount: 18 },
    ],
    createdAt: '2024-02-15T00:00:00Z',
    lastUpdated: '2024-03-15T00:00:00Z'
  },
  
  // Technology Sector
  {
    id: 'tech-001',
    jobId: 'job-tech-001',
    category: 'technology',
    totalInvestmentUSD: 300000,
    fullTimeJobsCreated: 25,
    partTimeJobsCreated: 10,
    youthJobsCreated: 30,
    femaleJobsCreated: 8,
    trackingMethod: 'on_chain_payroll',
    verifiedOnChain: true,
    monthlySalaryData: [
      { month: '2024-01', totalPayrollUSD: 25000, employeeCount: 35 },
      { month: '2024-02', totalPayrollUSD: 26000, employeeCount: 35 },
      { month: '2024-03', totalPayrollUSD: 27000, employeeCount: 35 },
    ],
    createdAt: '2024-01-05T00:00:00Z',
    lastUpdated: '2024-03-05T00:00:00Z'
  },
  
  // Real Estate Sector
  {
    id: 'realestate-001',
    jobId: 'job-realestate-001',
    category: 'real_estate',
    totalInvestmentUSD: 180000,
    fullTimeJobsCreated: 18,
    partTimeJobsCreated: 12,
    youthJobsCreated: 20,
    femaleJobsCreated: 6,
    trackingMethod: 'orange_money',
    verifiedOnChain: false,
    monthlySalaryData: [
      { month: '2024-01', totalPayrollUSD: 15000, employeeCount: 30 },
      { month: '2024-02', totalPayrollUSD: 15500, employeeCount: 30 },
      { month: '2024-03', totalPayrollUSD: 16000, employeeCount: 30 },
    ],
    createdAt: '2024-01-12T00:00:00Z',
    lastUpdated: '2024-03-12T00:00:00Z'
  },
  
  // Automobile Sector
  {
    id: 'auto-001',
    jobId: 'job-auto-001',
    category: 'automobile',
    totalInvestmentUSD: 100000,
    fullTimeJobsCreated: 12,
    partTimeJobsCreated: 8,
    youthJobsCreated: 15,
    femaleJobsCreated: 3,
    trackingMethod: 'africell_money',
    verifiedOnChain: false,
    monthlySalaryData: [
      { month: '2024-02', totalPayrollUSD: 8000, employeeCount: 20 },
      { month: '2024-03', totalPayrollUSD: 8500, employeeCount: 20 },
    ],
    createdAt: '2024-02-10T00:00:00Z',
    lastUpdated: '2024-03-10T00:00:00Z'
  },
  
  // Telecommunications Sector
  {
    id: 'telecom-001',
    jobId: 'job-telecom-001',
    category: 'telecommunications',
    totalInvestmentUSD: 250000,
    fullTimeJobsCreated: 30,
    partTimeJobsCreated: 15,
    youthJobsCreated: 35,
    femaleJobsCreated: 12,
    trackingMethod: 'on_chain_payroll',
    verifiedOnChain: true,
    monthlySalaryData: [
      { month: '2024-01', totalPayrollUSD: 22000, employeeCount: 45 },
      { month: '2024-02', totalPayrollUSD: 23000, employeeCount: 45 },
      { month: '2024-03', totalPayrollUSD: 24000, employeeCount: 45 },
    ],
    createdAt: '2024-01-08T00:00:00Z',
    lastUpdated: '2024-03-08T00:00:00Z'
  },
  {
    id: 'telecom-002',
    jobId: 'job-telecom-002',
    category: 'telecommunications',
    totalInvestmentUSD: 90000,
    fullTimeJobsCreated: 8,
    partTimeJobsCreated: 6,
    youthJobsCreated: 10,
    femaleJobsCreated: 4,
    trackingMethod: 'bank_transfer',
    verifiedOnChain: false,
    monthlySalaryData: [
      { month: '2024-02', totalPayrollUSD: 6000, employeeCount: 14 },
      { month: '2024-03', totalPayrollUSD: 6200, employeeCount: 14 },
    ],
    createdAt: '2024-02-20T00:00:00Z',
    lastUpdated: '2024-03-20T00:00:00Z'
  }
]

// Calculate dashboard statistics from mock data
export const calculateImpactStats = (): ImpactDashboardStats => {
  const totalJobsCreated = mockJobImpactData.reduce((sum, item) => 
    sum + item.fullTimeJobsCreated + item.partTimeJobsCreated, 0
  )
  
  const totalInvestmentUSD = mockJobImpactData.reduce((sum, item) => 
    sum + item.totalInvestmentUSD, 0
  )
  
  const jobsPer10KInvestment = Math.round((totalJobsCreated / totalInvestmentUSD) * 10000)
  
  // Category breakdown
  const categoryMap = new Map<JobCategory, { jobs: number, investment: number }>()
  mockJobImpactData.forEach(item => {
    const current = categoryMap.get(item.category) || { jobs: 0, investment: 0 }
    categoryMap.set(item.category, {
      jobs: current.jobs + item.fullTimeJobsCreated + item.partTimeJobsCreated,
      investment: current.investment + item.totalInvestmentUSD
    })
  })
  
  const categoryBreakdown = Array.from(categoryMap.entries()).map(([category, data]) => ({
    category,
    jobsCreated: data.jobs,
    investmentUSD: data.investment,
    percentage: Math.round((data.jobs / totalJobsCreated) * 100)
  }))
  
  // Monthly trends
  const monthlyMap = new Map<string, { jobs: number, investment: number }>()
  mockJobImpactData.forEach(item => {
    item.monthlySalaryData.forEach(monthData => {
      const current = monthlyMap.get(monthData.month) || { jobs: 0, investment: 0 }
      monthlyMap.set(monthData.month, {
        jobs: current.jobs + monthData.employeeCount,
        investment: current.investment + (item.totalInvestmentUSD / item.monthlySalaryData.length)
      })
    })
  })
  
  const monthlyTrends = Array.from(monthlyMap.entries()).map(([month, data]) => ({
    month,
    jobsCreated: data.jobs,
    investmentUSD: Math.round(data.investment)
  })).sort((a, b) => a.month.localeCompare(b.month))
  
  // Demographics
  const totalYouthJobs = mockJobImpactData.reduce((sum, item) => sum + item.youthJobsCreated, 0)
  const totalFemaleJobs = mockJobImpactData.reduce((sum, item) => sum + item.femaleJobsCreated, 0)
  const totalFullTimeJobs = mockJobImpactData.reduce((sum, item) => sum + item.fullTimeJobsCreated, 0)
  const totalPartTimeJobs = mockJobImpactData.reduce((sum, item) => sum + item.partTimeJobsCreated, 0)
  
  // Tracking methods
  const trackingMap = new Map<PaymentTrackingMethod, number>()
  mockJobImpactData.forEach(item => {
    trackingMap.set(item.trackingMethod, (trackingMap.get(item.trackingMethod) || 0) + 1)
  })
  
  const trackingMethods = Array.from(trackingMap.entries()).map(([method, count]) => ({
    method,
    count,
    percentage: Math.round((count / mockJobImpactData.length) * 100)
  }))
  
  return {
    totalJobsCreated,
    totalInvestmentUSD,
    jobsPer10KInvestment,
    categoryBreakdown,
    monthlyTrends,
    demographics: {
      youthEmployment: {
        total: totalYouthJobs,
        percentage: Math.round((totalYouthJobs / totalJobsCreated) * 100)
      },
      femaleEmployment: {
        total: totalFemaleJobs,
        percentage: Math.round((totalFemaleJobs / totalJobsCreated) * 100)
      },
      fullTimeVsPartTime: {
        fullTime: totalFullTimeJobs,
        partTime: totalPartTimeJobs
      }
    },
    trackingMethods
  }
}

// Public dashboard data
export const publicImpactDashboard: PublicImpactDashboard = {
  id: 'rexyyeign-impact-dashboard-2024',
  title: 'Rexyyeign Impact Dashboard 2024',
  description: 'Tracking job creation and investment impact across Sierra Leone\'s key economic sectors',
  lastUpdated: new Date().toISOString(),
  stats: calculateImpactStats(),
  featuredProjects: [
    {
      id: 'tech-001',
      title: 'Sierra Leone Tech Hub',
      category: 'technology',
      jobsCreated: 35,
      investmentUSD: 300000,
      impactScore: 95
    },
    {
      id: 'telecom-001',
      title: 'Rural Connectivity Project',
      category: 'telecommunications',
      jobsCreated: 45,
      investmentUSD: 250000,
      impactScore: 92
    },
    {
      id: 'health-001',
      title: 'Community Health Initiative',
      category: 'health',
      jobsCreated: 25,
      investmentUSD: 200000,
      impactScore: 88
    }
  ],
  recentActivity: [
    {
      id: 'activity-001',
      type: 'job_created',
      message: '15 new full-time positions created in Freetown Tech Hub',
      timestamp: '2024-03-15T10:30:00Z',
      category: 'technology'
    },
    {
      id: 'activity-002',
      type: 'investment_received',
      message: '$50,000 investment received for Agricultural Expansion Project',
      timestamp: '2024-03-14T14:20:00Z',
      category: 'agriculture'
    },
    {
      id: 'activity-003',
      type: 'milestone_reached',
      message: '100 jobs created milestone reached in Telecommunications sector',
      timestamp: '2024-03-13T09:15:00Z',
      category: 'telecommunications'
    }
  ]
}

// Category colors for charts
export const categoryColors: Record<JobCategory, string> = {
  education: '#3B82F6',
  health: '#10B981',
  agriculture: '#F59E0B',
  technology: '#8B5CF6',
  real_estate: '#EF4444',
  automobile: '#F97316',
  telecommunications: '#06B6D4',
  manufacturing: '#6B7280',
  retail: '#EC4899',
  services: '#84CC16',
  finance: '#0EA5E9',
  construction: '#A855F7',
  transportation: '#F59E0B',
  hospitality: '#10B981',
  energy: '#3B82F6',
  mining: '#6B7280'
}
