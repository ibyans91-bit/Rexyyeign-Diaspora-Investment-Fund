// AI Analysis API Endpoints

import { NextRequest, NextResponse } from 'next/server'
import { DiscoveryEngine } from '@/lib/ai/discovery-engine'
import { DueDiligenceEngine } from '@/lib/ai/due-diligence-engine'
import { RiskScoringEngine } from '@/lib/ai/risk-scoring-engine'
import {
  AnalysisRequest,
  AnalysisProgress,
  InvestmentOpportunity,
  DiscoveryFilters
} from '@/lib/ai/types'

// In-memory storage for demo purposes (use database in production)
const analysisProgress = new Map<string, AnalysisProgress>()
const analysisResults = new Map<string, any>()

// Discovery API Endpoint
export async function POST(request: NextRequest) {
  try {
    const { action, data } = await request.json()

    switch (action) {
      case 'discover':
        return await handleDiscovery(data)
      case 'due_diligence':
        return await handleDueDiligence(data)
      case 'risk_scoring':
        return await handleRiskScoring(data)
      case 'comprehensive_analysis':
        return await handleComprehensiveAnalysis(data)
      case 'get_progress':
        return await getAnalysisProgress(data.analysisId)
      case 'get_result':
        return await getAnalysisResult(data.analysisId)
      default:
        return NextResponse.json(
          { error: 'Invalid action' },
          { status: 400 }
        )
    }
  } catch (error) {
    console.error('AI Analysis API Error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

async function handleDiscovery(data: { filters: DiscoveryFilters }) {
  const { filters } = data
  const analysisId = `disc-${Date.now()}`

  // Initialize progress tracking
  analysisProgress.set(analysisId, {
    id: analysisId,
    opportunityId: 'discovery',
    type: 'discovery',
    status: 'processing',
    progress: 0,
    estimatedTime: 30,
    startedAt: new Date().toISOString()
  })

  // Start discovery process in background
  runDiscoveryAnalysis(analysisId, filters)

  return NextResponse.json({
    success: true,
    analysisId,
    message: 'Discovery analysis started',
    estimatedTime: 30
  })
}

async function handleDueDiligence(data: { opportunity: InvestmentOpportunity }) {
  const { opportunity } = data
  const analysisId = `dd-${Date.now()}-${opportunity.id}`

  // Initialize progress tracking
  analysisProgress.set(analysisId, {
    id: analysisId,
    opportunityId: opportunity.id,
    type: 'due_diligence',
    status: 'processing',
    progress: 0,
    estimatedTime: 45,
    startedAt: new Date().toISOString()
  })

  // Start due diligence process in background
  runDueDiligenceAnalysis(analysisId, opportunity)

  return NextResponse.json({
    success: true,
    analysisId,
    message: 'Due diligence analysis started',
    estimatedTime: 45
  })
}

async function handleRiskScoring(data: { opportunity: InvestmentOpportunity }) {
  const { opportunity } = data
  const analysisId = `risk-${Date.now()}-${opportunity.id}`

  // Initialize progress tracking
  analysisProgress.set(analysisId, {
    id: analysisId,
    opportunityId: opportunity.id,
    type: 'risk_scoring',
    status: 'processing',
    progress: 0,
    estimatedTime: 20,
    startedAt: new Date().toISOString()
  })

  // Start risk scoring process in background
  runRiskScoringAnalysis(analysisId, opportunity)

  return NextResponse.json({
    success: true,
    analysisId,
    message: 'Risk scoring analysis started',
    estimatedTime: 20
  })
}

async function handleComprehensiveAnalysis(data: {
  opportunity: InvestmentOpportunity,
  analysisTypes: string[]
}) {
  const { opportunity, analysisTypes } = data
  const analysisId = `comp-${Date.now()}-${opportunity.id}`

  // Initialize progress tracking
  analysisProgress.set(analysisId, {
    id: analysisId,
    opportunityId: opportunity.id,
    type: 'comprehensive',
    status: 'processing',
    progress: 0,
    estimatedTime: 60,
    startedAt: new Date().toISOString()
  })

  // Start comprehensive analysis in background
  runComprehensiveAnalysis(analysisId, opportunity, analysisTypes)

  return NextResponse.json({
    success: true,
    analysisId,
    message: 'Comprehensive analysis started',
    estimatedTime: 60
  })
}

async function getAnalysisProgress(analysisId: string) {
  const progress = analysisProgress.get(analysisId)

  if (!progress) {
    return NextResponse.json(
      { error: 'Analysis not found' },
      { status: 404 }
    )
  }

  return NextResponse.json({
    success: true,
    progress
  })
}

async function getAnalysisResult(analysisId: string) {
  const result = analysisResults.get(analysisId)
  const progress = analysisProgress.get(analysisId)

  if (!progress) {
    return NextResponse.json(
      { error: 'Analysis not found' },
      { status: 404 }
    )
  }

  if (progress.status !== 'completed') {
    return NextResponse.json({
      success: true,
      status: 'processing',
      progress,
      message: 'Analysis still in progress'
    })
  }

  return NextResponse.json({
    success: true,
    status: 'completed',
    result,
    analysisId
  })
}

// Background analysis functions
async function runDiscoveryAnalysis(analysisId: string, filters: DiscoveryFilters) {
  try {
    const discoveryEngine = DiscoveryEngine.getInstance()

    // Update progress
    updateProgress(analysisId, 10, 'Collecting data sources...')

    // Perform discovery
    const result = await discoveryEngine.discoverOpportunities(filters)

    // Update progress
    updateProgress(analysisId, 80, 'Generating insights...')

    // Store result
    analysisResults.set(analysisId, result)

    // Mark as completed
    updateProgress(analysisId, 100, 'Analysis completed')

    const progress = analysisProgress.get(analysisId)
    if (progress) {
      progress.status = 'completed'
      progress.completedAt = new Date().toISOString()
    }

  } catch (error) {
    console.error('Discovery analysis failed:', error)
    const progress = analysisProgress.get(analysisId)
    if (progress) {
      progress.status = 'failed'
      progress.error = (error as Error).message
    }
  }
}

async function runDueDiligenceAnalysis(analysisId: string, opportunity: InvestmentOpportunity) {
  try {
    const dueDiligenceEngine = DueDiligenceEngine.getInstance()

    updateProgress(analysisId, 20, 'Analyzing team...')

    const result = await dueDiligenceEngine.performDueDiligence(opportunity)

    updateProgress(analysisId, 90, 'Generating recommendations...')

    analysisResults.set(analysisId, result)

    updateProgress(analysisId, 100, 'Due diligence completed')

    const progress = analysisProgress.get(analysisId)
    if (progress) {
      progress.status = 'completed'
      progress.completedAt = new Date().toISOString()
    }

  } catch (error) {
    console.error('Due diligence analysis failed:', error)
    const progress = analysisProgress.get(analysisId)
    if (progress) {
      progress.status = 'failed'
      progress.error = (error as Error).message
    }
  }
}

async function runRiskScoringAnalysis(analysisId: string, opportunity: InvestmentOpportunity) {
  try {
    const riskScoringEngine = RiskScoringEngine.getInstance()

    updateProgress(analysisId, 30, 'Calculating security risk...')

    const result = await riskScoringEngine.calculateRiskScore(opportunity)

    updateProgress(analysisId, 90, 'Generating risk factors...')

    analysisResults.set(analysisId, result)

    updateProgress(analysisId, 100, 'Risk scoring completed')

    const progress = analysisProgress.get(analysisId)
    if (progress) {
      progress.status = 'completed'
      progress.completedAt = new Date().toISOString()
    }

  } catch (error) {
    console.error('Risk scoring analysis failed:', error)
    const progress = analysisProgress.get(analysisId)
    if (progress) {
      progress.status = 'failed'
      progress.error = (error as Error).message
    }
  }
}

async function runComprehensiveAnalysis(
  analysisId: string,
  opportunity: InvestmentOpportunity,
  analysisTypes: string[]
) {
  try {
    const results: any = {}
    let completed = 0
    const total = analysisTypes.length

    for (const analysisType of analysisTypes) {
      switch (analysisType) {
        case 'discovery':
          updateProgress(analysisId, (completed / total) * 80, `Running discovery analysis...`)
          const discoveryEngine = DiscoveryEngine.getInstance()
          results.discovery = await discoveryEngine.discoverOpportunities({
            sectors: [opportunity.sector],
            minFunding: 0,
            maxFunding: opportunity.fundingGoal * 2,
            location: [opportunity.location],
            riskLevel: ['low', 'medium'],
            minScore: 0,
            status: ['active']
          })
          break

        case 'due_diligence':
          updateProgress(analysisId, (completed / total) * 80, `Running due diligence...`)
          const dueDiligenceEngine = DueDiligenceEngine.getInstance()
          results.dueDiligence = await dueDiligenceEngine.performDueDiligence(opportunity)
          break

        case 'risk_scoring':
          updateProgress(analysisId, (completed / total) * 80, `Running risk scoring...`)
          const riskScoringEngine = RiskScoringEngine.getInstance()
          results.riskScoring = await riskScoringEngine.calculateRiskScore(opportunity)
          break
      }

      completed++
    }

    updateProgress(analysisId, 90, 'Generating comprehensive report...')

    // Generate comprehensive summary
    results.comprehensive = generateComprehensiveSummary(results)

    analysisResults.set(analysisId, results)

    updateProgress(analysisId, 100, 'Comprehensive analysis completed')

    const progress = analysisProgress.get(analysisId)
    if (progress) {
      progress.status = 'completed'
      progress.completedAt = new Date().toISOString()
    }

  } catch (error) {
    console.error('Comprehensive analysis failed:', error)
    const progress = analysisProgress.get(analysisId)
    if (progress) {
      progress.status = 'failed'
      progress.error = (error as Error).message
    }
  }
}

function updateProgress(analysisId: string, progress: number, message?: string) {
  const analysis = analysisProgress.get(analysisId)
  if (analysis) {
    analysis.progress = progress
    if (message) {
      // In a real implementation, you might store messages separately
      console.log(`Analysis ${analysisId}: ${message}`)
    }
  }
}

function generateComprehensiveSummary(results: any): any {
  const summary: {
    overallScore: number
    recommendation: string
    keyInsights: string[]
    riskLevel: string
    investmentReadiness: string
    nextSteps: string[]
  } = {
    overallScore: 0,
    recommendation: '',
    keyInsights: [],
    riskLevel: '',
    investmentReadiness: '',
    nextSteps: []
  }

  // Calculate overall score from available analyses
  let scoreCount = 0
  let totalScore = 0

  if (results.dueDiligence) {
    totalScore += results.dueDiligence.overallScore
    scoreCount++
  }

  if (results.riskScoring) {
    totalScore += results.riskScoring.overall
    scoreCount++
  }

  if (scoreCount > 0) {
    summary.overallScore = totalScore / scoreCount
  }

  // Generate recommendation based on scores
  if (summary.overallScore >= 0.8) {
    summary.recommendation = 'Highly Recommended for Investment'
    summary.riskLevel = 'Low'
    summary.investmentReadiness = 'Ready'
  } else if (summary.overallScore >= 0.7) {
    summary.recommendation = 'Recommended with Due Diligence'
    summary.riskLevel = 'Moderate'
    summary.investmentReadiness = 'Nearly Ready'
  } else if (summary.overallScore >= 0.6) {
    summary.recommendation = 'Consider with Caution'
    summary.riskLevel = 'Moderate-High'
    summary.investmentReadiness = 'Needs Improvements'
  } else {
    summary.recommendation = 'Not Recommended - High Risk'
    summary.riskLevel = 'High'
    summary.investmentReadiness = 'Not Ready'
  }

  // Generate key insights
  if (results.dueDiligence) {
    summary.keyInsights.push(`Due Diligence Score: ${Math.round(results.dueDiligence.overallScore * 100)}%`)
    summary.keyInsights.push(`Team Strength: ${results.dueDiligence.sections.team.score > 0.7 ? 'Strong' : 'Needs Improvement'}`)
    summary.keyInsights.push(`Market Position: ${results.dueDiligence.sections.market.score > 0.7 ? 'Favorable' : 'Challenging'}`)
  }

  if (results.riskScoring) {
    summary.keyInsights.push(`Risk Score: ${Math.round(results.riskScoring.overall * 100)}%`)
    summary.keyInsights.push(`Security Risk: ${results.riskScoring.categories.security > 0.7 ? 'Low' : 'Moderate-High'}`)
    summary.keyInsights.push(`Compliance Risk: ${results.riskScoring.categories.compliance > 0.7 ? 'Low' : 'Moderate-High'}`)
  }

  // Generate next steps
  if (summary.overallScore >= 0.7) {
    summary.nextSteps.push('Proceed with investment documentation')
    summary.nextSteps.push('Schedule founder call for final questions')
    summary.nextSteps.push('Prepare investment agreement')
  } else {
    summary.nextSteps.push('Request additional information from entrepreneur')
    summary.nextSteps.push('Conduct manual review of red flags')
    summary.nextSteps.push('Monitor for improvements over time')
  }

  return summary
}

// GET endpoint for retrieving all analyses
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const type = searchParams.get('type')
  const opportunityId = searchParams.get('opportunityId')

  try {
    if (type === 'progress') {
      const progressList = Array.from(analysisProgress.values())
      return NextResponse.json({
        success: true,
        analyses: progressList
      })
    }

    if (type === 'results') {
      const resultsList = Array.from(analysisResults.entries()).map(([id, result]) => ({
        id,
        result,
        timestamp: new Date().toISOString()
      }))
      return NextResponse.json({
        success: true,
        results: resultsList
      })
    }

    if (opportunityId) {
      const opportunityResults = Array.from(analysisResults.entries())
        .filter(([id]) => id.includes(opportunityId))
        .map(([id, result]) => ({ id, result }))

      return NextResponse.json({
        success: true,
        opportunityId,
        results: opportunityResults
      })
    }

    return NextResponse.json(
      { error: 'Invalid request parameters' },
      { status: 400 }
    )
  } catch (error) {
    console.error('GET Analysis API Error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}