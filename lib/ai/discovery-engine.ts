// AI Discovery Engine for Investment Opportunities

import { InvestmentOpportunity, DiscoveryResult, MarketTrend, DiscoveryFilters, AIInsight } from './types'

export class DiscoveryEngine {
  private static instance: DiscoveryEngine
  private dataSources: Map<string, any> = new Map()
  private marketTrends: Map<string, MarketTrend> = new Map()

  static getInstance(): DiscoveryEngine {
    if (!DiscoveryEngine.instance) {
      DiscoveryEngine.instance = new DiscoveryEngine()
    }
    return DiscoveryEngine.instance
  }

  async discoverOpportunities(filters: DiscoveryFilters): Promise<DiscoveryResult> {
    try {
      // 1. Data Collection from Multiple Sources
      const rawData = await this.collectData(filters)

      // 2. AI-Powered Pattern Recognition
      const patterns = await this.identifyPatterns(rawData)

      // 3. Market Trend Analysis
      const trends = await this.analyzeMarketTrends()

      // 4. Opportunity Scoring and Ranking
      const scoredOpportunities = await this.scoreOpportunities(rawData, patterns)

      // 5. Filter and Qualify Opportunities
      const qualifiedOpportunities = this.filterOpportunities(scoredOpportunities, filters)

      // 6. Generate Insights
      const insights = await this.generateInsights(qualifiedOpportunities, trends)

      return {
        opportunities: qualifiedOpportunities,
        trends: Array.from(trends.values()),
        insights,
        recommendations: this.generateRecommendations(qualifiedOpportunities, trends),
        totalScored: scoredOpportunities.length,
        qualifiedCount: qualifiedOpportunities.length
      }
    } catch (error) {
      console.error('Discovery Engine Error:', error)
      throw new Error('Failed to discover investment opportunities')
    }
  }

  private async collectData(filters: DiscoveryFilters): Promise<any[]> {
    // Simulate data collection from various sources
    const sources = [
      this.collectFromDatabase(filters),
      this.collectFromMarketData(filters),
      this.collectFromSocialMedia(filters),
      this.collectFromNewsSources(filters),
      this.collectFromGovernmentData(filters)
    ]

    const results = await Promise.allSettled(sources)
    return results
      .filter(result => result.status === 'fulfilled')
      .flatMap(result => (result as PromiseFulfilledResult<any>).value)
  }

  private async collectFromDatabase(filters: DiscoveryFilters): Promise<any[]> {
    // Simulate database query for existing opportunities
    return [
      {
        id: 'disc-1',
        title: 'AI-Powered Farming Analytics Platform',
        entrepreneur: 'Sarah Kamara',
        category: 'AgriTech',
        sector: 'agriculture',
        location: 'Makeni',
        fundingGoal: 75000,
        fundingRaised: 25000,
        description: 'Machine learning platform for crop yield prediction and precision farming',
        status: 'active',
        createdAt: new Date().toISOString(),
        dataQuality: 0.85,
        completeness: 0.90
      },
      {
        id: 'disc-2',
        title: 'Solar-Powered Cold Chain Logistics',
        entrepreneur: 'Mohamed Bangura',
        category: 'Renewable Energy',
        sector: 'agriculture',
        location: 'Bo',
        fundingGoal: 120000,
        fundingRaised: 45000,
        description: 'Solar refrigeration systems for agricultural produce transportation',
        status: 'active',
        createdAt: new Date().toISOString(),
        dataQuality: 0.78,
        completeness: 0.85
      }
    ]
  }

  private async collectFromMarketData(filters: DiscoveryFilters): Promise<any[]> {
    // Simulate market data collection
    return [
      {
        source: 'market_data',
        sector: 'agriculture',
        growthRate: 0.15,
        marketSize: 2500000,
        competition: 'medium',
        opportunityScore: 0.82
      },
      {
        source: 'market_data',
        sector: 'real_estate',
        growthRate: 0.08,
        marketSize: 5000000,
        competition: 'high',
        opportunityScore: 0.71
      }
    ]
  }

  private async collectFromSocialMedia(filters: DiscoveryFilters): Promise<any[]> {
    // Simulate social media sentiment analysis
    return [
      {
        platform: 'twitter',
        mentions: 1250,
        sentiment: 0.75,
        engagement: 0.68,
        trending: true
      },
      {
        platform: 'linkedin',
        mentions: 890,
        sentiment: 0.82,
        engagement: 0.71,
        trending: false
      }
    ]
  }

  private async collectFromNewsSources(filters: DiscoveryFilters): Promise<any[]> {
    // Simulate news source analysis
    return [
      {
        source: 'sierra_leone_news',
        headline: 'Government Announces $100M Agriculture Investment Fund',
        sentiment: 0.88,
        relevance: 0.92,
        publishedAt: new Date().toISOString()
      }
    ]
  }

  private async collectFromGovernmentData(filters: DiscoveryFilters): Promise<any[]> {
    // Simulate government data sources
    return [
      {
        source: 'ministry_of_agriculture',
        policy: 'Feed Salone Initiative',
        fundingAvailable: 100000000,
        eligibility: ['youth_entrepreneurs', 'agriculture'],
        deadline: '2025-12-31'
      }
    ]
  }

  private async identifyPatterns(data: any[]): Promise<any[]> {
    // AI Pattern Recognition Algorithm
    const patterns = []

    // Pattern 1: High-growth sectors with low competition
    const sectorGrowth = this.calculateSectorGrowth(data)
    const highGrowthSectors = sectorGrowth.filter(s => s.growthRate > 0.12 && s.competitionScore < 0.7)

    patterns.push({
      type: 'market_opportunity',
      description: 'High-growth sectors with manageable competition',
      data: highGrowthSectors,
      confidence: 0.85
    })

    // Pattern 2: Youth-led innovation trends
    const youthProjects = data.filter(d => d.youthLed && d.innovationScore > 0.8)
    patterns.push({
      type: 'youth_innovation',
      description: 'Strong youth-led innovation in technology sectors',
      data: youthProjects,
      confidence: 0.78
    })

    return patterns
  }

  private calculateSectorGrowth(data: any[]): any[] {
    // Calculate growth metrics by sector
    interface SectorMetrics {
      totalProjects: number
      avgFunding: number
      growthRate: number
      competitionScore: number
    }
    const sectors: Record<string, SectorMetrics> = {}

    data.forEach(item => {
      if (!sectors[item.sector]) {
        sectors[item.sector] = {
          totalProjects: 0,
          avgFunding: 0,
          growthRate: 0,
          competitionScore: 0
        }
      }

      sectors[item.sector]!.totalProjects++
      sectors[item.sector]!.avgFunding += item.fundingGoal || 0
    })

    return Object.entries(sectors).map(([sector, metrics]) => {
      const m = metrics as SectorMetrics
      return {
        sector,
        totalProjects: m.totalProjects,
        avgFunding: m.avgFunding / m.totalProjects,
        growthRate: m.growthRate,
        competitionScore: m.competitionScore
      }
    })
  }

  private async analyzeMarketTrends(): Promise<Map<string, MarketTrend>> {
    const trends = new Map<string, MarketTrend>()

    // Agriculture Sector Trends
    trends.set('agriculture', {
      sector: 'agriculture',
      trend: 'rising',
      growth: 0.15,
      confidence: 0.88,
      timeframe: '12_months',
      drivers: [
        'Government Feed Salone Initiative',
        'Climate-smart farming adoption',
        'Digital marketplace growth',
        'International investment ($100M AfDB funding)'
      ]
    })

    // Real Estate Sector Trends
    trends.set('real_estate', {
      sector: 'real_estate',
      trend: 'stable',
      growth: 0.08,
      confidence: 0.75,
      timeframe: '12_months',
      drivers: [
        'Urban population growth',
        'Diaspora investment',
        'Tourism sector recovery',
        'Infrastructure development'
      ]
    })

    // Technology Sector Trends
    trends.set('technology', {
      sector: 'technology',
      trend: 'rising',
      growth: 0.22,
      confidence: 0.82,
      timeframe: '12_months',
      drivers: [
        'Digital transformation initiatives',
        'Youth entrepreneurship',
        'Mobile penetration increase',
        'Government tech policies'
      ]
    })

    return trends
  }

  private async scoreOpportunities(opportunities: any[], patterns: any[]): Promise<InvestmentOpportunity[]> {
    return opportunities.map(opp => {
      let score = 0
      let scoreFactors = []

      // Base score from data quality
      score += (opp.dataQuality || 0.5) * 0.2
      scoreFactors.push(`Data Quality: ${(opp.dataQuality || 0.5) * 100}%`)

      // Market alignment score
      const marketAlignment = this.calculateMarketAlignment(opp, patterns)
      score += marketAlignment * 0.3
      scoreFactors.push(`Market Alignment: ${marketAlignment * 100}%`)

      // Innovation score
      const innovationScore = opp.innovationScore || 0.7
      score += innovationScore * 0.25
      scoreFactors.push(`Innovation: ${innovationScore * 100}%`)

      // Social impact score
      const impactScore = this.calculateImpactScore(opp)
      score += impactScore * 0.25
      scoreFactors.push(`Social Impact: ${impactScore * 100}%`)

      return {
        ...opp,
        aiScore: Math.round(score * 100),
        scoreFactors,
        aiRecommendation: this.getRecommendation(score)
      }
    }).sort((a, b) => b.aiScore - a.aiScore)
  }

  private calculateMarketAlignment(opportunity: any, patterns: any[]): number {
    let alignment = 0.5 // Base alignment

    // Check if opportunity matches high-growth patterns
    patterns.forEach(pattern => {
      if (pattern.type === 'market_opportunity' &&
        pattern.data.some((p: any) => p.sector === opportunity.sector)) {
        alignment += 0.2
      }

      if (pattern.type === 'youth_innovation' && opportunity.youthLed) {
        alignment += 0.15
      }
    })

    return Math.min(alignment, 1.0)
  }

  private calculateImpactScore(opportunity: any): number {
    let score = 0.5

    // Job creation potential
    if (opportunity.jobTarget > 50) score += 0.2
    else if (opportunity.jobTarget > 20) score += 0.1

    // Sector impact multiplier
    const sectorImpact: Record<string, number> = {
      agriculture: 0.2,
      education: 0.15,
      health: 0.15,
      technology: 0.1,
      real_estate: 0.05
    }

    score += sectorImpact[opportunity.sector] || 0

    return Math.min(score, 1.0)
  }

  private getRecommendation(score: number): string {
    if (score >= 0.85) return 'Highly Recommended'
    if (score >= 0.75) return 'Recommended'
    if (score >= 0.65) return 'Consider'
    return 'Review Required'
  }

  private filterOpportunities(opportunities: InvestmentOpportunity[], filters: DiscoveryFilters): InvestmentOpportunity[] {
    return opportunities.filter(opp => {
      // Sector filter
      if (filters.sectors.length > 0 && !filters.sectors.includes(opp.sector)) {
        return false
      }

      // Funding range filter
      if (opp.fundingGoal < filters.minFunding || opp.fundingGoal > filters.maxFunding) {
        return false
      }

      // Location filter
      if (filters.location.length > 0 && !filters.location.includes(opp.location)) {
        return false
      }

      // Minimum score filter
      if ((opp.aiScore || 0) < filters.minScore) {
        return false
      }

      return true
    })
  }

  private async generateInsights(opportunities: InvestmentOpportunity[], trends: Map<string, MarketTrend>): Promise<string[]> {
    const insights = []

    // Insight 1: Sector concentration
    const sectorCounts = opportunities.reduce((acc, opp) => {
      acc[opp.sector] = (acc[opp.sector] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    const topSector = Object.entries(sectorCounts).sort((a, b) => b[1] - a[1])[0]
    if (topSector) {
      insights.push(`${topSector[0]} sector dominates with ${topSector[1]} opportunities (${Math.round(topSector[1] / opportunities.length * 100)}%)`)
    }

    // Insight 2: Funding trends
    const avgFunding = opportunities.reduce((sum, opp) => sum + opp.fundingGoal, 0) / opportunities.length
    insights.push(`Average funding requirement: $${Math.round(avgFunding).toLocaleString()}`)

    // Insight 3: Geographic distribution
    const locations = [...new Set(opportunities.map(opp => opp.location))]
    insights.push(`Opportunities spread across ${locations.length} locations`)

    // Insight 4: Trend alignment
    const alignedOpportunities = opportunities.filter(opp => {
      const trend = trends.get(opp.sector)
      return trend && trend.trend === 'rising'
    })
    insights.push(`${alignedOpportunities.length} opportunities align with rising market trends`)

    return insights
  }

  private generateRecommendations(opportunities: InvestmentOpportunity[], trends: Map<string, MarketTrend>): string[] {
    const recommendations = []

    // Recommendation 1: Focus on high-growth sectors
    const risingSectors = Array.from(trends.entries())
      .filter(([, trend]) => trend.trend === 'rising')
      .map(([sector]) => sector)

    if (risingSectors.length > 0) {
      recommendations.push(`Prioritize investments in rising sectors: ${risingSectors.join(', ')}`)
    }

    // Recommendation 2: Diversification
    const sectors = [...new Set(opportunities.map(opp => opp.sector))]
    if (sectors.length < 3) {
      recommendations.push('Consider diversifying across multiple sectors to reduce risk')
    }

    // Recommendation 3: Youth-led opportunities
    const youthOpportunities = opportunities.filter(opp => opp.youthLed)
    if (youthOpportunities.length > opportunities.length * 0.5) {
      recommendations.push('Strong youth-led innovation pipeline - consider youth-focused investment strategy')
    }

    return recommendations
  }
}