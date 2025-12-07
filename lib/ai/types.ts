// AI Analysis Types and Interfaces for Investment Vetting System

export interface InvestmentOpportunity {
  id: string
  title: string
  entrepreneur: string
  category: string
  sector: string
  location: string
  fundingGoal: number
  fundingRaised: number
  description: string
  milestones: Milestone[]
  status: 'active' | 'pending' | 'completed'
  createdAt: string
  updatedAt: string
  aiScore?: number
  scoreFactors?: string[]
  aiRecommendation?: string
  dataQuality?: number
  innovationScore?: number
  youthLed?: boolean
  jobTarget?: number
}

export interface Milestone {
  id: string
  title: string
  description: string
  amount: number
  jobTarget: number
  verification: string[]
  status: 'pending' | 'in_progress' | 'completed'
}

export interface AIAnalysis {
  id: string
  opportunityId: string
  analysisType: 'discovery' | 'due_diligence' | 'risk_scoring'
  score: number
  confidence: number
  insights: string[]
  redFlags: string[]
  recommendations: string[]
  dataPoints: DataPoint[]
  createdAt: string
  modelVersion: string
}

export interface DataPoint {
  category: string
  metric: string
  value: number | string
  weight: number
  source: string
  timestamp: string
}

export interface RiskScore {
  overall: number
  categories: {
    security: number
    compliance: number
    finance: number
    technology: number
    protocol: number
    operations: number
  }
  factors: RiskFactor[]
  recommendation: 'low_risk' | 'moderate_risk' | 'high_risk' | 'very_high_risk'
}

export interface RiskFactor {
  category: string
  factor: string
  impact: 'low' | 'medium' | 'high' | 'critical'
  description: string
  mitigation: string
}

export interface DueDiligenceResult {
  opportunityId: string
  overallScore: number
  sections: {
    team: TeamAnalysis
    market: MarketAnalysis
    financial: FinancialAnalysis
    technical: TechnicalAnalysis
    legal: LegalAnalysis
  }
  summary: string
  recommendations: string[]
  completionRate: number
}

export interface TeamAnalysis {
  score: number
  teamSize: number
  experience: number
  background: string[]
  redFlags: string[]
  strengths: string[]
}

export interface MarketAnalysis {
  score: number
  marketSize: number
  growthRate: number
  competition: string[]
  opportunities: string[]
  threats: string[]
}

export interface FinancialAnalysis {
  score: number
  revenue: number
  burnRate: number
  runway: number
  profitability: string
  projections: FinancialProjection[]
}

export interface FinancialProjection {
  period: string
  revenue: number
  expenses: number
  profit: number
}

export interface TechnicalAnalysis {
  score: number
  technology: string[]
  infrastructure: string
  scalability: number
  security: number
  innovation: string[]
}

export interface LegalAnalysis {
  score: number
  compliance: string[]
  licenses: string[]
  risks: string[]
  recommendations: string[]
}

export interface DiscoveryResult {
  opportunities: InvestmentOpportunity[]
  trends: MarketTrend[]
  insights: string[]
  recommendations: string[]
  totalScored: number
  qualifiedCount: number
}

export interface MarketTrend {
  sector: string
  trend: 'rising' | 'stable' | 'declining'
  growth: number
  confidence: number
  timeframe: string
  drivers: string[]
}

export interface AIModelConfig {
  name: string
  version: string
  weights: Record<string, number>
  thresholds: Record<string, number>
  lastUpdated: string
  accuracy: number
}

export interface AnalysisRequest {
  opportunityId: string
  analysisTypes: ('discovery' | 'due_diligence' | 'risk_scoring')[]
  priority: 'low' | 'medium' | 'high'
  userId: string
}

export interface AnalysisProgress {
  id: string
  opportunityId: string
  type: string
  status: 'pending' | 'processing' | 'completed' | 'failed'
  progress: number
  estimatedTime: number
  startedAt: string
  completedAt?: string
  error?: string
}

// AI Model Weights for Risk Scoring (SeC FiT Pro Framework)
export const RISK_SCORING_WEIGHTS = {
  security: 0.20,      // Smart contract audits, infrastructure security
  compliance: 0.15,     // Regulatory compatibility, legal compliance
  finance: 0.15,        // Financial transparency, reporting
  technology: 0.15,      // Protocol availability, tech infrastructure
  protocol: 0.20,       // Whitepaper quality, governance
  operations: 0.15       // Operations, monitoring capabilities
}

// Due Diligence Scoring Weights
export const DUE_DILIGENCE_WEIGHTS = {
  team: 0.25,           // Team experience and background
  market: 0.20,          // Market size and growth potential
  financial: 0.25,       // Financial health and projections
  technical: 0.20,       // Technology and infrastructure
  legal: 0.10            // Legal and regulatory compliance
}

// Risk Thresholds
export const RISK_THRESHOLDS = {
  low_risk: 0.8,         // 80-100 score
  moderate_risk: 0.6,     // 60-79 score
  high_risk: 0.4,        // 40-59 score
  very_high_risk: 0       // 0-39 score
}

// Discovery Filters
export interface DiscoveryFilters {
  sectors: string[]
  minFunding: number
  maxFunding: number
  location: string[]
  riskLevel: ('low' | 'medium' | 'high')[]
  minScore: number
  status: string[]
}

export interface AIInsight {
  type: 'opportunity' | 'risk' | 'recommendation' | 'trend'
  title: string
  description: string
  impact: 'low' | 'medium' | 'high'
  actionable: boolean
  data: any
  timestamp: string
}