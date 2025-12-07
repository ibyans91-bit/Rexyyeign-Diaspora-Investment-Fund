"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import {
  Brain,
  TrendingUp,
  Shield,
  AlertTriangle,
  CheckCircle,
  Eye,
  BarChart3,
  Target,
  Activity,
  DollarSign,
  Users,
  Star
} from "@/components/icons"
import {
  AIInsight,
  InvestmentOpportunity,
  RiskScore,
  DueDiligenceResult
} from "@/lib/ai/types"

interface AIDashboardProps {
  userId: string
}

export function AIDashboard({ userId }: AIDashboardProps) {
  const [insights, setInsights] = useState<AIInsight[]>([])
  const [recentAnalyses, setRecentAnalyses] = useState<any[]>([])
  const [marketTrends, setMarketTrends] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadAIData()
  }, [userId])

  const loadAIData = async () => {
    try {
      // Load recent analyses
      const analysesResponse = await fetch(`/api/ai-analysis?type=results&userId=${userId}`)
      const { results } = await analysesResponse.json()
      setRecentAnalyses(results.slice(0, 5))

      // Load market trends
      const trendsResponse = await fetch('/api/ai-analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'discover',
          data: {
            filters: {
              sectors: [],
              minFunding: 0,
              maxFunding: 1000000,
              location: [],
              riskLevel: ['low', 'medium'],
              minScore: 0,
              status: ['active']
            }
          }
        })
      })

      if (trendsResponse.ok) {
        const { analysisId } = await trendsResponse.json()
        // Poll for results
        setTimeout(async () => {
          const resultResponse = await fetch(`/api/ai-analysis?action=get_result&analysisId=${analysisId}`)
          const { result } = await resultResponse.json()
          if (result && result.trends) {
            setMarketTrends(result.trends)
          }
        }, 5000)
      }

      // Generate AI insights
      const generatedInsights = generateAIInsights(results)
      setInsights(generatedInsights)
    } catch (error) {
      console.error('Failed to load AI data:', error)
    } finally {
      setLoading(false)
    }
  }

  const generateAIInsights = (analyses: any[]): AIInsight[] => {
    const insights: AIInsight[] = []

    // Insight 1: High-performing sectors
    const sectorPerformance = analyses.reduce((acc, analysis) => {
      if (analysis.result && analysis.result.opportunityId) {
        const sector = analysis.result.opportunityId.split('-')[0]
        acc[sector] = (acc[sector] || 0) + 1
      }
      return acc
    }, {})

    const topSector = Object.entries(sectorPerformance).sort(([, a], [, b]) => (b as number) - (a as number))[0]
    if (topSector) {
      insights.push({
        type: 'trend',
        title: 'Top Performing Sector',
        description: `${topSector[0]} sector shows highest investment activity with ${topSector[1]} opportunities`,
        impact: 'high',
        actionable: true,
        data: { sector: topSector[0], count: topSector[1] },
        timestamp: new Date().toISOString()
      })
    }

    // Insight 2: Risk patterns
    const riskScores = analyses
      .filter(a => a.result && a.result.riskScoring)
      .map(a => a.result.riskScoring.overall)

    if (riskScores.length > 0) {
      const avgRisk = riskScores.reduce((sum, score) => sum + score, 0) / riskScores.length
      insights.push({
        type: 'risk',
        title: 'Portfolio Risk Level',
        description: `Average risk score across analyzed opportunities: ${Math.round(avgRisk * 100)}%`,
        impact: avgRisk < 0.6 ? 'low' : avgRisk < 0.8 ? 'medium' : 'high',
        actionable: true,
        data: { averageRisk: avgRisk, count: riskScores.length },
        timestamp: new Date().toISOString()
      })
    }

    // Insight 3: Investment opportunities
    const highScoreOpportunities = analyses.filter(a =>
      a.result && a.result.dueDiligence && a.result.dueDiligence.overallScore > 0.8
    )

    if (highScoreOpportunities.length > 0) {
      insights.push({
        type: 'opportunity',
        title: 'High-Quality Opportunities',
        description: `${highScoreOpportunities.length} opportunities scored above 80% in due diligence`,
        impact: 'high',
        actionable: true,
        data: { count: highScoreOpportunities.length, opportunities: highScoreOpportunities },
        timestamp: new Date().toISOString()
      })
    }

    return insights
  }

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'opportunity':
        return <Target className="h-4 w-4 text-green-500" />
      case 'risk':
        return <Shield className="h-4 w-4 text-red-500" />
      case 'recommendation':
        return <CheckCircle className="h-4 w-4 text-blue-500" />
      case 'trend':
        return <TrendingUp className="h-4 w-4 text-purple-500" />
      default:
        return <Activity className="h-4 w-4 text-gray-500" />
    }
  }

  const getInsightColor = (impact: string) => {
    switch (impact) {
      case 'high':
        return 'border-red-200 bg-red-50'
      case 'medium':
        return 'border-yellow-200 bg-yellow-50'
      case 'low':
        return 'border-green-200 bg-green-50'
      default:
        return 'border-gray-200 bg-gray-50'
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 0.8) return 'text-green-600'
    if (score >= 0.6) return 'text-yellow-600'
    return 'text-red-600'
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* AI Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5" />
            AI Investment Intelligence
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {recentAnalyses.length}
              </div>
              <div className="text-sm text-muted-foreground">
                Analyses Completed
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {insights.filter(i => i.type === 'opportunity').length}
              </div>
              <div className="text-sm text-muted-foreground">
                Opportunities Found
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">
                {marketTrends.filter(t => t.trend === 'rising').length}
              </div>
              <div className="text-sm text-muted-foreground">
                Rising Sectors
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">
                {Math.round((recentAnalyses.filter(a => a.result && a.result.riskScoring)
                  .reduce((sum, a) => sum + a.result.riskScoring.overall, 0) /
                  Math.max(recentAnalyses.filter(a => a.result && a.result.riskScoring).length, 1)) * 100)}%
              </div>
              <div className="text-sm text-muted-foreground">
                Avg Risk Score
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* AI Insights */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Eye className="h-5 w-5" />
            AI-Generated Insights
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {insights.map((insight, index) => (
              <div key={index} className={`p-4 rounded-lg border ${getInsightColor(insight.impact)}`}>
                <div className="flex items-start gap-3">
                  <div className="mt-1">
                    {getInsightIcon(insight.type)}
                  </div>
                  <div className="flex-1">
                    <div className="font-medium mb-1">{insight.title}</div>
                    <div className="text-sm text-muted-foreground mb-2">
                      {insight.description}
                    </div>
                    {insight.actionable && (
                      <Button size="sm" variant="outline" className="text-xs">
                        Take Action
                      </Button>
                    )}
                  </div>
                  <Badge variant={insight.impact === 'high' ? 'destructive' : 'outline'}>
                    {insight.impact.toUpperCase()}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Market Trends */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Market Trends Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {marketTrends.map((trend, index) => (
              <div key={index} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-medium capitalize">{trend.sector.replace('_', ' ')}</span>
                  <div className="flex items-center gap-1">
                    {trend.trend === 'rising' ? (
                      <TrendingUp className="h-4 w-4 text-green-500" />
                    ) : trend.trend === 'stable' ? (
                      <div className="h-4 w-4 bg-blue-500 rounded-full" />
                    ) : (
                      <TrendingUp className="h-4 w-4 text-red-500 rotate-180" />
                    )}
                    <span className="text-sm font-medium">
                      {(trend.growth * 100).toFixed(1)}%
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Confidence:</span>
                    <span>{(trend.confidence * 100).toFixed(0)}%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Timeframe:</span>
                    <span>{trend.timeframe}</span>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t">
                  <div className="text-xs font-medium mb-2">Key Drivers:</div>
                  <div className="space-y-1">
                    {trend.drivers.slice(0, 2).map((driver: string, i: number) => (
                      <div key={i} className="text-xs text-muted-foreground flex items-center gap-1">
                        <div className="w-1 h-1 bg-green-500 rounded-full" />
                        {driver}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Analyses */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Recent AI Analyses
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentAnalyses.map((analysis, index) => (
              <div key={analysis.id} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <div className="font-medium">
                    {analysis.id.split('-')[0].toUpperCase()} Analysis
                  </div>
                  <Badge variant="outline">
                    {new Date(analysis.timestamp).toLocaleDateString()}
                  </Badge>
                </div>

                {analysis.result && (
                  <div className="space-y-3">
                    {analysis.result.dueDiligence && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Due Diligence Score:</span>
                        <span className={`font-medium ${getScoreColor(analysis.result.dueDiligence.overallScore)}`}>
                          {Math.round(analysis.result.dueDiligence.overallScore * 100)}%
                        </span>
                      </div>
                    )}

                    {analysis.result.riskScoring && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Risk Score:</span>
                        <span className={`font-medium ${getScoreColor(analysis.result.riskScoring.overall)}`}>
                          {Math.round(analysis.result.riskScoring.overall * 100)}%
                        </span>
                      </div>
                    )}

                    {analysis.result.discovery && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Opportunities Found:</span>
                        <span className="font-medium text-blue-600">
                          {analysis.result.discovery.qualifiedCount}
                        </span>
                      </div>
                    )}

                    {analysis.result.comprehensive && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Overall Score:</span>
                          <span className={`font-medium ${getScoreColor(analysis.result.comprehensive.overallScore)}`}>
                            {Math.round(analysis.result.comprehensive.overallScore * 100)}%
                          </span>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {analysis.result.comprehensive.recommendation}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}