"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  Search, 
  Filter, 
  TrendingUp, 
  Eye,
  Star,
  MapPin,
  DollarSign
} from "@/components/icons"
import { DiscoveryResult, DiscoveryFilters, InvestmentOpportunity } from "@/lib/ai/types"

interface AIDiscoveryPanelProps {
  onOpportunitySelect?: (opportunity: InvestmentOpportunity) => void
}

export function AIDiscoveryPanel({ onOpportunitySelect }: AIDiscoveryPanelProps) {
  const [isDiscovering, setIsDiscovering] = useState(false)
  const [discoveryResult, setDiscoveryResult] = useState<DiscoveryResult | null>(null)
  const [filters, setFilters] = useState<DiscoveryFilters>({
    sectors: [],
    minFunding: 0,
    maxFunding: 500000,
    location: [],
    riskLevel: ['low', 'medium'],
    minScore: 60,
    status: ['active']
  })

  const startDiscovery = async () => {
    setIsDiscovering(true)
    
    try {
      const response = await fetch('/api/ai-analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'discover',
          data: { filters }
        })
      })

      const { analysisId } = await response.json()
      
      // Poll for results
      pollDiscoveryResults(analysisId)
    } catch (error) {
      console.error('Failed to start discovery:', error)
      setIsDiscovering(false)
    }
  }

  const pollDiscoveryResults = async (analysisId: string) => {
    const poll = async () => {
      try {
        const response = await fetch(`/api/ai-analysis?action=get_result&analysisId=${analysisId}`)
        const { status, result } = await response.json()
        
        if (status === 'completed') {
          setDiscoveryResult(result)
          setIsDiscovering(false)
        } else if (status === 'processing') {
          setTimeout(poll, 3000) // Poll every 3 seconds
        } else {
          setIsDiscovering(false)
          console.error('Discovery failed')
        }
      } catch (error) {
        console.error('Error polling discovery results:', error)
        setIsDiscovering(false)
      }
    }

    poll()
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'rising':
        return <TrendingUp className="h-4 w-4 text-green-500" />
      case 'stable':
        return <div className="h-4 w-4 bg-blue-500 rounded-full" />
      case 'declining':
        return <TrendingUp className="h-4 w-4 text-red-500 rotate-180" />
      default:
        return <div className="h-4 w-4 bg-gray-500 rounded-full" />
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 85) return 'text-green-600'
    if (score >= 75) return 'text-blue-600'
    if (score >= 65) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getRecommendationBadge = (recommendation: string) => {
    switch (recommendation) {
      case 'Highly Recommended':
        return 'bg-green-100 text-green-800'
      case 'Recommended':
        return 'bg-blue-100 text-blue-800'
      case 'Consider':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-red-100 text-red-800'
    }
  }

  return (
    <div className="space-y-6">
      {/* Discovery Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            AI Opportunity Discovery
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Filters */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="sectors">Sectors</Label>
                <Select 
                  value={filters.sectors.join(',')} 
                  onValueChange={(value) => setFilters(prev => ({
                    ...prev,
                    sectors: value ? value.split(',') : []
                  }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="All Sectors" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="agriculture">Agriculture</SelectItem>
                    <SelectItem value="real_estate">Real Estate</SelectItem>
                    <SelectItem value="education">Education</SelectItem>
                    <SelectItem value="health">Health</SelectItem>
                    <SelectItem value="technology">Technology</SelectItem>
                    <SelectItem value="luxury_goods">Luxury Goods</SelectItem>
                    <SelectItem value="automotive">Automotive</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="minFunding">Min Funding (USDC)</Label>
                <Input
                  id="minFunding"
                  type="number"
                  value={filters.minFunding}
                  onChange={(e) => setFilters(prev => ({
                    ...prev,
                    minFunding: parseInt(e.target.value) || 0
                  }))}
                />
              </div>

              <div>
                <Label htmlFor="maxFunding">Max Funding (USDC)</Label>
                <Input
                  id="maxFunding"
                  type="number"
                  value={filters.maxFunding}
                  onChange={(e) => setFilters(prev => ({
                    ...prev,
                    maxFunding: parseInt(e.target.value) || 500000
                  }))}
                />
              </div>

              <div>
                <Label htmlFor="location">Location</Label>
                <Select 
                  value={filters.location.join(',')} 
                  onValueChange={(value) => setFilters(prev => ({
                    ...prev,
                    location: value ? value.split(',') : []
                  }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="All Locations" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="freetown">Freetown</SelectItem>
                    <SelectItem value="bo">Bo</SelectItem>
                    <SelectItem value="makeni">Makeni</SelectItem>
                    <SelectItem value="kenema">Kenema</SelectItem>
                    <SelectItem value="kono">Kono</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="minScore">Min AI Score</Label>
                <Input
                  id="minScore"
                  type="number"
                  min="0"
                  max="100"
                  value={filters.minScore}
                  onChange={(e) => setFilters(prev => ({
                    ...prev,
                    minScore: parseInt(e.target.value) || 0
                  }))}
                />
              </div>

              <div className="flex items-end">
                <Button 
                  onClick={startDiscovery}
                  disabled={isDiscovering}
                  className="w-full"
                >
                  {isDiscovering ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                      Discovering...
                    </>
                  ) : (
                    <>
                      <Search className="h-4 w-4 mr-2" />
                      Start Discovery
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Discovery Results */}
      {discoveryResult && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Eye className="h-5 w-5" />
                Discovery Results
              </span>
              <Badge variant="outline">
                {discoveryResult.qualifiedCount} of {discoveryResult.totalScored} Qualified
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Summary Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">
                    {discoveryResult.qualifiedCount}
                  </div>
                  <div className="text-sm text-blue-800">
                    Qualified Opportunities
                  </div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    {discoveryResult.trends.filter(t => t.trend === 'rising').length}
                  </div>
                  <div className="text-sm text-green-800">
                    Rising Sectors
                  </div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">
                    {discoveryResult.insights.length}
                  </div>
                  <div className="text-sm text-purple-800">
                    Key Insights
                  </div>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-lg">
                  <div className="text-2xl font-bold text-orange-600">
                    {Math.round(discoveryResult.opportunities.reduce((sum, opp) => sum + opp.fundingGoal, 0) / discoveryResult.opportunities.length).toLocaleString()}
                  </div>
                  <div className="text-sm text-orange-800">
                    Avg Funding Goal
                  </div>
                </div>
              </div>

              {/* Market Trends */}
              <div className="space-y-3">
                <h4 className="font-semibold">Market Trends Analysis:</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {discoveryResult.trends.map((trend, index) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium capitalize">{trend.sector.replace('_', ' ')}</span>
                        {getTrendIcon(trend.trend)}
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span>Growth:</span>
                          <span className="font-medium">{(trend.growth * 100).toFixed(1)}%</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Confidence:</span>
                          <span className="font-medium">{(trend.confidence * 100).toFixed(0)}%</span>
                        </div>
                      </div>
                      <div className="mt-3">
                        <div className="text-xs font-medium mb-1">Key Drivers:</div>
                        <div className="space-y-1">
                          {trend.drivers.slice(0, 2).map((driver, i) => (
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
              </div>

              {/* Investment Opportunities */}
              <div className="space-y-3">
                <h4 className="font-semibold">Top Investment Opportunities:</h4>
                <div className="space-y-3">
                  {discoveryResult.opportunities.slice(0, 6).map((opportunity, index) => (
                    <div key={opportunity.id} className="p-4 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                         onClick={() => onOpportunitySelect?.(opportunity)}>
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <div className="font-medium">{opportunity.title}</div>
                          <div className="text-sm text-muted-foreground">{opportunity.entrepreneur}</div>
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <Badge className={getRecommendationBadge(opportunity.aiRecommendation)}>
                            {opportunity.aiRecommendation}
                          </Badge>
                          <div className={`text-sm font-medium ${getScoreColor(opportunity.aiScore)}`}>
                            {opportunity.aiScore}/100
                          </div>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-muted-foreground" />
                          <span>{opportunity.location}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <DollarSign className="h-3 w-3 text-muted-foreground" />
                          <span>{opportunity.fundingGoal.toLocaleString()} USDC</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 text-muted-foreground" />
                          <span>{opportunity.sector}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <TrendingUp className="h-3 w-3 text-muted-foreground" />
                          <span>{Math.round((opportunity.fundingRaised / opportunity.fundingGoal) * 100)}% Funded</span>
                        </div>
                      </div>

                      {opportunity.scoreFactors && opportunity.scoreFactors.length > 0 && (
                        <div className="mt-3 pt-3 border-t">
                          <div className="text-xs font-medium mb-1">AI Score Factors:</div>
                          <div className="flex flex-wrap gap-1">
                            {opportunity.scoreFactors.map((factor, i) => (
                              <Badge key={i} variant="outline" className="text-xs">
                                {factor}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Insights */}
              <div className="space-y-3">
                <h4 className="font-semibold">AI-Generated Insights:</h4>
                <div className="space-y-2">
                  {discoveryResult.insights.map((insight, index) => (
                    <div key={index} className="flex items-start gap-2 p-3 bg-blue-50 rounded-lg">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-1.5 flex-shrink-0" />
                      <span className="text-sm">{insight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommendations */}
              <div className="space-y-3">
                <h4 className="font-semibold">Strategic Recommendations:</h4>
                <div className="space-y-2">
                  {discoveryResult.recommendations.map((recommendation, index) => (
                    <div key={index} className="flex items-start gap-2 p-3 bg-green-50 rounded-lg">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-1.5 flex-shrink-0" />
                      <span className="text-sm">{recommendation}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}