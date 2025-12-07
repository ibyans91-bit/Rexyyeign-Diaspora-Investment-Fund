"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { 
  Brain, 
  Search, 
  Shield, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle,
  Target,
  Eye,
  BarChart3,
  Filter
} from "@/components/icons"
import { 
  InvestmentOpportunity,
  DiscoveryFilters,
  AIInsight,
  RiskScore,
  DueDiligenceResult
} from "@/lib/ai/types"

interface SmartInvestmentAssistantProps {
  onOpportunitySelect?: (opportunity: InvestmentOpportunity) => void
}

export function SmartInvestmentAssistant({ onOpportunitySelect }: SmartInvestmentAssistantProps) {
  const [activeTab, setActiveTab] = useState<'discovery' | 'analysis' | 'portfolio'>('discovery')
  const [userPreferences, setUserPreferences] = useState({
    riskTolerance: 'medium' as 'low' | 'medium' | 'high',
    investmentGoals: ['growth', 'impact'],
    preferredSectors: [] as string[],
    maxInvestment: 10000,
    minROI: 15
  })
  const [aiRecommendations, setAiRecommendations] = useState<AIInsight[]>([])
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const generatePersonalizedRecommendations = async () => {
    setIsAnalyzing(true)
    
    try {
      // Simulate AI analysis based on user preferences
      const recommendations = await analyzeUserPreferences(userPreferences)
      setAiRecommendations(recommendations)
    } catch (error) {
      console.error('Failed to generate recommendations:', error)
    } finally {
      setIsAnalyzing(false)
    }
  }

  const analyzeUserPreferences = async (preferences: any): Promise<AIInsight[]> => {
    // Simulate AI analysis
    const insights: AIInsight[] = []

    // Insight 1: Risk-aligned opportunities
    if (preferences.riskTolerance === 'low') {
      insights.push({
        type: 'recommendation',
        title: 'Low-Risk Investment Opportunities',
        description: 'Based on your risk tolerance, consider agriculture and real estate projects with established track records',
        impact: 'high',
        actionable: true,
        data: { riskLevel: 'low', sectors: ['agriculture', 'real_estate'] },
        timestamp: new Date().toISOString()
      })
    } else if (preferences.riskTolerance === 'high') {
      insights.push({
        type: 'recommendation',
        title: 'High-Growth Potential',
        description: 'Your risk profile suggests exploring technology and automotive sectors for higher returns',
        impact: 'high',
        actionable: true,
        data: { riskLevel: 'high', sectors: ['technology', 'automotive'] },
        timestamp: new Date().toISOString()
      })
    }

    // Insight 2: Goal-based recommendations
    if (preferences.investmentGoals.includes('impact')) {
      insights.push({
        type: 'opportunity',
        title: 'High Social Impact Projects',
        description: 'Education and healthcare projects align with your impact goals, showing strong community benefits',
        impact: 'high',
        actionable: true,
        data: { impactScore: 0.85, sectors: ['education', 'health'] },
        timestamp: new Date().toISOString()
      })
    }

    // Insight 3: Sector opportunities
    if (preferences.preferredSectors.length > 0) {
      insights.push({
        type: 'trend',
        title: 'Preferred Sectors Analysis',
        description: `${preferences.preferredSectors.join(', ')} sectors show strong growth trends matching your interests`,
        impact: 'medium',
        actionable: true,
        data: { sectors: preferences.preferredSectors, growth: 0.18 },
        timestamp: new Date().toISOString()
      })
    }

    return insights
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'text-green-600'
      case 'medium': return 'text-yellow-600'
      case 'high': return 'text-red-600'
      default: return 'text-gray-600'
    }
  }

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'opportunity':
        return <Target className="h-5 w-5 text-green-500" />
      case 'risk':
        return <Shield className="h-5 w-5 text-red-500" />
      case 'recommendation':
        return <CheckCircle className="h-5 w-5 text-blue-500" />
      case 'trend':
        return <TrendingUp className="h-5 w-5 text-purple-500" />
      default:
        return <Brain className="h-5 w-5 text-gray-500" />
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5" />
            AI Investment Assistant
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Tab Navigation */}
          <div className="flex space-x-1 mb-6">
            <Button
              variant={activeTab === 'discovery' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveTab('discovery')}
            >
              <Search className="h-4 w-4 mr-2" />
              Discovery
            </Button>
            <Button
              variant={activeTab === 'analysis' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveTab('analysis')}
            >
              <BarChart3 className="h-4 w-4 mr-2" />
              Analysis
            </Button>
            <Button
              variant={activeTab === 'portfolio' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveTab('portfolio')}
            >
              <Target className="h-4 w-4 mr-2" />
              Portfolio
            </Button>
          </div>

          {/* Discovery Tab */}
          {activeTab === 'discovery' && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-lg font-semibold mb-2">Find Your Perfect Investment</h3>
                <p className="text-muted-foreground">AI-powered discovery tailored to your preferences</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="riskTolerance">Risk Tolerance</Label>
                    <select 
                      id="riskTolerance"
                      value={userPreferences.riskTolerance}
                      onChange={(e) => setUserPreferences(prev => ({
                        ...prev,
                        riskTolerance: e.target.value as any
                      }))}
                      className="w-full p-2 border rounded-md"
                    >
                      <option value="low">Low Risk - Conservative</option>
                      <option value="medium">Medium Risk - Balanced</option>
                      <option value="high">High Risk - Aggressive</option>
                    </select>
                  </div>

                  <div>
                    <Label htmlFor="maxInvestment">Max Investment (USDC)</Label>
                    <Input
                      id="maxInvestment"
                      type="number"
                      value={userPreferences.maxInvestment}
                      onChange={(e) => setUserPreferences(prev => ({
                        ...prev,
                        maxInvestment: parseInt(e.target.value) || 10000
                      }))}
                    />
                  </div>

                  <div>
                    <Label htmlFor="minROI">Minimum Expected ROI (%)</Label>
                    <Input
                      id="minROI"
                      type="number"
                      value={userPreferences.minROI}
                      onChange={(e) => setUserPreferences(prev => ({
                        ...prev,
                        minROI: parseInt(e.target.value) || 15
                      }))}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label>Investment Goals</Label>
                    <div className="space-y-2">
                      {['growth', 'impact', 'income', 'diversification'].map(goal => (
                        <label key={goal} className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={userPreferences.investmentGoals.includes(goal)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setUserPreferences(prev => ({
                                  ...prev,
                                  investmentGoals: [...prev.investmentGoals, goal]
                                }))
                              } else {
                                setUserPreferences(prev => ({
                                  ...prev,
                                  investmentGoals: prev.investmentGoals.filter(g => g !== goal)
                                }))
                              }
                            }}
                          />
                          <span className="capitalize">{goal}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label>Preferred Sectors</Label>
                    <div className="space-y-2">
                      {['agriculture', 'real_estate', 'education', 'health', 'technology', 'automotive'].map(sector => (
                        <label key={sector} className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={userPreferences.preferredSectors.includes(sector)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setUserPreferences(prev => ({
                                  ...prev,
                                  preferredSectors: [...prev.preferredSectors, sector]
                                }))
                              } else {
                                setUserPreferences(prev => ({
                                  ...prev,
                                  preferredSectors: prev.preferredSectors.filter(s => s !== sector)
                                }))
                              }
                            }}
                          />
                          <span className="capitalize">{sector.replace('_', ' ')}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <Button 
                  onClick={generatePersonalizedRecommendations}
                  disabled={isAnalyzing}
                  className="w-full md:w-auto"
                >
                  {isAnalyzing ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                      Analyzing Preferences...
                    </>
                  ) : (
                    <>
                      <Brain className="h-4 w-4 mr-2" />
                      Generate AI Recommendations
                    </>
                  )}
                </Button>
              </div>
            </div>
          )}

          {/* Analysis Tab */}
          {activeTab === 'analysis' && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-lg font-semibold mb-2">Investment Analysis Tools</h3>
                <p className="text-muted-foreground">Comprehensive AI analysis for informed decisions</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="cursor-pointer hover:shadow-md transition-shadow">
                  <CardContent className="p-4 text-center">
                    <Shield className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                    <h4 className="font-semibold mb-1">Risk Assessment</h4>
                    <p className="text-sm text-muted-foreground">
                      Advanced risk scoring using SeC FiT Pro framework
                    </p>
                    <Button size="sm" className="mt-3 w-full">
                      Analyze Risk
                    </Button>
                  </CardContent>
                </Card>

                <Card className="cursor-pointer hover:shadow-md transition-shadow">
                  <CardContent className="p-4 text-center">
                    <BarChart3 className="h-8 w-8 text-green-500 mx-auto mb-2" />
                    <h4 className="font-semibold mb-1">Due Diligence</h4>
                    <p className="text-sm text-muted-foreground">
                      Automated analysis of team, market, financial, technical, and legal aspects
                    </p>
                    <Button size="sm" className="mt-3 w-full">
                      Start Analysis
                    </Button>
                  </CardContent>
                </Card>

                <Card className="cursor-pointer hover:shadow-md transition-shadow">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="h-8 w-8 text-purple-500 mx-auto mb-2" />
                    <h4 className="font-semibold mb-1">Market Trends</h4>
                    <p className="text-sm text-muted-foreground">
                      Real-time market analysis and trend identification
                    </p>
                    <Button size="sm" className="mt-3 w-full">
                      View Trends
                    </Button>
                  </CardContent>
                </Card>

                <Card className="cursor-pointer hover:shadow-md transition-shadow">
                  <CardContent className="p-4 text-center">
                    <Target className="h-8 w-8 text-orange-500 mx-auto mb-2" />
                    <h4 className="font-semibold mb-1">Portfolio Optimization</h4>
                    <p className="text-sm text-muted-foreground">
                      AI-powered portfolio rebalancing and optimization
                    </p>
                    <Button size="sm" className="mt-3 w-full">
                      Optimize
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* Portfolio Tab */}
          {activeTab === 'portfolio' && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-lg font-semibold mb-2">Portfolio Intelligence</h3>
                <p className="text-muted-foreground">AI insights for your investment portfolio</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">12</div>
                  <div className="text-sm text-blue-800">Total Investments</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">78%</div>
                  <div className="text-sm text-green-800">Success Rate</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">18.5%</div>
                  <div className="text-sm text-purple-800">Avg ROI</div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold">AI Portfolio Insights</h4>
                <div className="space-y-3">
                  <div className="p-3 bg-muted rounded-lg">
                    <div className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="font-medium text-sm">Strong Diversification</div>
                        <div className="text-xs text-muted-foreground">
                          Your portfolio is well-diversified across 5 sectors with optimal risk distribution
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 bg-muted rounded-lg">
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="font-medium text-sm">Overexposure Risk</div>
                        <div className="text-xs text-muted-foreground">
                          Consider reducing technology sector allocation from 45% to 35%
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 bg-muted rounded-lg">
                    <div className="flex items-start gap-2">
                      <TrendingUp className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="font-medium text-sm">Growth Opportunity</div>
                        <div className="text-xs text-muted-foreground">
                          Agriculture sector shows 25% growth potential - consider increasing allocation
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* AI Recommendations */}
      {aiRecommendations.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Eye className="h-5 w-5" />
              Personalized AI Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {aiRecommendations.map((insight, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <div className="flex items-start gap-3">
                    <div className="mt-1">
                      {getInsightIcon(insight.type)}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium mb-1">{insight.title}</div>
                      <div className="text-sm text-muted-foreground mb-3">
                        {insight.description}
                      </div>
                      {insight.actionable && (
                        <Button size="sm" className="text-xs">
                          Explore Opportunities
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
      )}
    </div>
  )
}