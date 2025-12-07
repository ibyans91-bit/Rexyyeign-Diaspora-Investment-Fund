"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Brain,
  Search,
  Shield,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  BarChart3,
  Target,
  Eye
} from "@/components/icons"
import {
  AnalysisProgress,
  DueDiligenceResult,
  RiskScore,
  DiscoveryResult,
  InvestmentOpportunity
} from "@/lib/ai/types"

interface AIAnalysisPanelProps {
  opportunity: InvestmentOpportunity
  onAnalysisComplete?: (result: any) => void
}

export function AIAnalysisPanel({ opportunity, onAnalysisComplete }: AIAnalysisPanelProps) {
  const [activeAnalysis, setActiveAnalysis] = useState<string | null>(null)
  const [analysisProgress, setAnalysisProgress] = useState<AnalysisProgress | null>(null)
  const [results, setResults] = useState<{
    discovery?: DiscoveryResult
    dueDiligence?: DueDiligenceResult
    riskScoring?: RiskScore
    comprehensive?: any
  }>({})

  const startAnalysis = async (type: string) => {
    setActiveAnalysis(type)

    try {
      const response = await fetch('/api/ai-analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: type === 'comprehensive' ? 'comprehensive_analysis' : type,
          data: type === 'comprehensive'
            ? { opportunity, analysisTypes: ['due_diligence', 'risk_scoring'] }
            : { opportunity }
        })
      })

      const { analysisId } = await response.json()

      // Poll for progress
      pollProgress(analysisId, type)
    } catch (error) {
      console.error('Failed to start analysis:', error)
      setActiveAnalysis(null)
    }
  }

  const pollProgress = async (analysisId: string, type: string) => {
    const poll = async () => {
      try {
        const response = await fetch(`/api/ai-analysis?action=get_progress&analysisId=${analysisId}`)
        const { progress } = await response.json()

        setAnalysisProgress(progress)

        if (progress.status === 'completed') {
          // Get results
          const resultResponse = await fetch(`/api/ai-analysis?action=get_result&analysisId=${analysisId}`)
          const { result } = await resultResponse.json()

          setResults(prev => ({
            ...prev,
            [type]: result
          }))

          setActiveAnalysis(null)
          onAnalysisComplete?.(result)
        } else if (progress.status === 'failed') {
          setActiveAnalysis(null)
          console.error('Analysis failed:', progress.error)
        } else {
          setTimeout(poll, 2000) // Poll every 2 seconds
        }
      } catch (error) {
        console.error('Error polling progress:', error)
        setActiveAnalysis(null)
      }
    }

    poll()
  }

  const getScoreColor = (score: number) => {
    if (score >= 0.8) return 'text-green-600'
    if (score >= 0.6) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getRiskBadgeColor = (recommendation: string) => {
    switch (recommendation) {
      case 'low_risk': return 'bg-green-100 text-green-800'
      case 'moderate_risk': return 'bg-yellow-100 text-yellow-800'
      case 'high_risk': return 'bg-orange-100 text-orange-800'
      case 'very_high_risk': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6 relative isolate">
      {/* Analysis Controls */}
      <Card className="relative bg-card border-2 shadow-sm">
        <CardHeader className="bg-muted/30">
          <CardTitle className="flex items-center gap-2 relative z-10">
            <Brain className="h-5 w-5" />
            AI Investment Analysis
          </CardTitle>
        </CardHeader>
        <CardContent className="relative z-10 bg-card">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Button
              variant={results.discovery ? "default" : "outline"}
              onClick={() => startAnalysis('discovery')}
              disabled={activeAnalysis !== null}
              className="w-full"
            >
              <Search className="h-4 w-4 mr-2" />
              Discovery
            </Button>

            <Button
              variant={results.dueDiligence ? "default" : "outline"}
              onClick={() => startAnalysis('due_diligence')}
              disabled={activeAnalysis !== null}
              className="w-full"
            >
              <BarChart3 className="h-4 w-4 mr-2" />
              Due Diligence
            </Button>

            <Button
              variant={results.riskScoring ? "default" : "outline"}
              onClick={() => startAnalysis('risk_scoring')}
              disabled={activeAnalysis !== null}
              className="w-full"
            >
              <Shield className="h-4 w-4 mr-2" />
              Risk Scoring
            </Button>

            <Button
              variant={results.comprehensive ? "default" : "outline"}
              onClick={() => startAnalysis('comprehensive')}
              disabled={activeAnalysis !== null}
              className="w-full"
            >
              <Target className="h-4 w-4 mr-2" />
              Comprehensive
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Progress Display */}
      {analysisProgress && (
        <Card className="relative bg-card border-2 shadow-sm">
          <CardHeader className="bg-muted/30">
            <CardTitle className="flex items-center gap-2 relative z-10">
              <Clock className="h-5 w-5" />
              Analysis in Progress
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10 bg-card">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">
                  {analysisProgress.type.replace('_', ' ').toUpperCase()}
                </span>
                <span className="text-sm text-muted-foreground">
                  {analysisProgress.progress}% Complete
                </span>
              </div>
              <Progress value={analysisProgress.progress} className="w-full" />
              <p className="text-xs text-muted-foreground">
                Estimated time: {analysisProgress.estimatedTime} seconds
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Discovery Results */}
      {results.discovery && (
        <Card className="relative bg-card border-2 shadow-sm">
          <CardHeader className="bg-muted/30">
            <CardTitle className="flex items-center gap-2 relative z-10">
              <Search className="h-5 w-5" />
              Discovery Analysis Results
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10 bg-card">
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">
                    {results.discovery.qualifiedCount}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Qualified Opportunities
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {results.discovery.trends.length}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Market Trends Identified
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">
                    {results.discovery.insights.length}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Key Insights Generated
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold">Key Insights:</h4>
                {results.discovery.insights.map((insight: string, index: number) => (
                  <div key={index} className="flex items-start gap-2 text-sm">
                    <TrendingUp className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>{insight}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold">Recommendations:</h4>
                {results.discovery.recommendations.map((rec, index) => (
                  <div key={index} className="flex items-start gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                    <span>{rec}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Due Diligence Results */}
      {results.dueDiligence && (
        <Card className="relative bg-card border-2 shadow-sm">
          <CardHeader className="bg-muted/30">
            <CardTitle className="flex items-center gap-2 relative z-10">
              <BarChart3 className="h-5 w-5" />
              Due Diligence Analysis
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10 bg-card">
            <div className="space-y-6">
              {/* Overall Score */}
              <div className="text-center">
                <div className={`text-4xl font-bold ${getScoreColor(results.dueDiligence.overallScore)}`}>
                  {Math.round(results.dueDiligence.overallScore * 100)}%
                </div>
                <div className="text-sm text-muted-foreground">
                  Overall Due Diligence Score
                </div>
              </div>

              {/* Section Scores */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                <div className="text-center">
                  <div className={`text-lg font-semibold ${getScoreColor(results.dueDiligence.sections.team.score)}`}>
                    {Math.round(results.dueDiligence.sections.team.score * 100)}%
                  </div>
                  <div className="text-xs text-muted-foreground">Team</div>
                </div>
                <div className="text-center">
                  <div className={`text-lg font-semibold ${getScoreColor(results.dueDiligence.sections.market.score)}`}>
                    {Math.round(results.dueDiligence.sections.market.score * 100)}%
                  </div>
                  <div className="text-xs text-muted-foreground">Market</div>
                </div>
                <div className="text-center">
                  <div className={`text-lg font-semibold ${getScoreColor(results.dueDiligence.sections.financial.score)}`}>
                    {Math.round(results.dueDiligence.sections.financial.score * 100)}%
                  </div>
                  <div className="text-xs text-muted-foreground">Financial</div>
                </div>
                <div className="text-center">
                  <div className={`text-lg font-semibold ${getScoreColor(results.dueDiligence.sections.technical.score)}`}>
                    {Math.round(results.dueDiligence.sections.technical.score * 100)}%
                  </div>
                  <div className="text-xs text-muted-foreground">Technical</div>
                </div>
                <div className="text-center">
                  <div className={`text-lg font-semibold ${getScoreColor(results.dueDiligence.sections.legal.score)}`}>
                    {Math.round(results.dueDiligence.sections.legal.score * 100)}%
                  </div>
                  <div className="text-xs text-muted-foreground">Legal</div>
                </div>
              </div>

              {/* Summary */}
              <div className="p-4 bg-muted rounded-lg">
                <h4 className="font-semibold mb-2">Summary:</h4>
                <p className="text-sm leading-relaxed">{results.dueDiligence.summary}</p>
              </div>

              {/* Recommendations */}
              <div className="space-y-2">
                <h4 className="font-semibold">Recommendations:</h4>
                {results.dueDiligence.recommendations.map((rec, index) => (
                  <div key={index} className="flex items-start gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                    <span>{rec}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Risk Scoring Results */}
      {results.riskScoring && (
        <Card className="relative bg-card border-2 shadow-sm">
          <CardHeader className="bg-muted/30">
            <CardTitle className="flex items-center gap-2 relative z-10">
              <Shield className="h-5 w-5" />
              Risk Scoring Analysis
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10 bg-card">
            <div className="space-y-6">
              {/* Overall Risk Score */}
              <div className="text-center">
                <div className={`text-4xl font-bold ${getScoreColor(results.riskScoring.overall)}`}>
                  {Math.round(results.riskScoring.overall * 100)}%
                </div>
                <Badge className={getRiskBadgeColor(results.riskScoring.recommendation)}>
                  {results.riskScoring.recommendation.replace('_', ' ').toUpperCase()}
                </Badge>
              </div>

              {/* Category Scores */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <div className={`text-lg font-semibold ${getScoreColor(results.riskScoring.categories.security)}`}>
                    {Math.round(results.riskScoring.categories.security * 100)}%
                  </div>
                  <div className="text-xs text-muted-foreground">Security</div>
                </div>
                <div className="text-center">
                  <div className={`text-lg font-semibold ${getScoreColor(results.riskScoring.categories.compliance)}`}>
                    {Math.round(results.riskScoring.categories.compliance * 100)}%
                  </div>
                  <div className="text-xs text-muted-foreground">Compliance</div>
                </div>
                <div className="text-center">
                  <div className={`text-lg font-semibold ${getScoreColor(results.riskScoring.categories.finance)}`}>
                    {Math.round(results.riskScoring.categories.finance * 100)}%
                  </div>
                  <div className="text-xs text-muted-foreground">Finance</div>
                </div>
                <div className="text-center">
                  <div className={`text-lg font-semibold ${getScoreColor(results.riskScoring.categories.technology)}`}>
                    {Math.round(results.riskScoring.categories.technology * 100)}%
                  </div>
                  <div className="text-xs text-muted-foreground">Technology</div>
                </div>
                <div className="text-center">
                  <div className={`text-lg font-semibold ${getScoreColor(results.riskScoring.categories.protocol)}`}>
                    {Math.round(results.riskScoring.categories.protocol * 100)}%
                  </div>
                  <div className="text-xs text-muted-foreground">Protocol</div>
                </div>
                <div className="text-center">
                  <div className={`text-lg font-semibold ${getScoreColor(results.riskScoring.categories.operations)}`}>
                    {Math.round(results.riskScoring.categories.operations * 100)}%
                  </div>
                  <div className="text-xs text-muted-foreground">Operations</div>
                </div>
              </div>

              {/* Risk Factors */}
              {results.riskScoring.factors.length > 0 && (
                <div className="space-y-3">
                  <h4 className="font-semibold">Risk Factors:</h4>
                  {results.riskScoring.factors.map((factor, index) => (
                    <div key={index} className="p-3 border rounded-lg">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <div className="font-medium text-sm">{factor.factor}</div>
                          <div className="text-xs text-muted-foreground mt-1">
                            {factor.description}
                          </div>
                          <div className="text-xs text-blue-600 mt-2">
                            <strong>Mitigation:</strong> {factor.mitigation}
                          </div>
                        </div>
                        <Badge variant={factor.impact === 'critical' ? 'destructive' : 'outline'}>
                          {factor.impact.toUpperCase()}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Comprehensive Results */}
      {results.comprehensive && (
        <Card className="relative bg-card border-2 shadow-sm">
          <CardHeader className="bg-muted/30">
            <CardTitle className="flex items-center gap-2 relative z-10">
              <Target className="h-5 w-5" />
              Comprehensive Analysis Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10 bg-card">
            <div className="space-y-6">
              {/* Overall Assessment */}
              <div className="text-center">
                <div className={`text-4xl font-bold ${getScoreColor(results.comprehensive.overallScore)}`}>
                  {Math.round(results.comprehensive.overallScore * 100)}%
                </div>
                <div className="text-lg font-semibold text-muted-foreground mt-2">
                  {results.comprehensive.recommendation}
                </div>
                <Badge className="mt-2">
                  Risk Level: {results.comprehensive.riskLevel}
                </Badge>
              </div>

              {/* Key Insights */}
              <div className="space-y-3">
                <h4 className="font-semibold">Key Insights:</h4>
                {results.comprehensive.keyInsights.map((insight: string, index: number) => (
                  <div key={index} className="flex items-start gap-2 text-sm">
                    <Eye className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                    <span>{insight}</span>
                  </div>
                ))}
              </div>

              {/* Investment Readiness */}
              <div className="p-4 bg-muted rounded-lg">
                <h4 className="font-semibold mb-2">Investment Readiness:</h4>
                <div className="text-lg font-medium">
                  {results.comprehensive.investmentReadiness}
                </div>
              </div>

              {/* Next Steps */}
              <div className="space-y-2">
                <h4 className="font-semibold">Recommended Next Steps:</h4>
                {results.comprehensive.nextSteps.map((step: string, index: number) => (
                  <div key={index} className="flex items-start gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}