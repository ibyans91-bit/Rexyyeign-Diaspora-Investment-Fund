export interface ScoreCriteria {
  id: string
  name: string
  description: string
  weight: number
  maxScore: number
}

export interface ScoreResult {
  criteriaId: string
  score: number
  notes?: string
}

export interface ProjectScore {
  total: number
  maxPossible: number
  criteria: {
    [key: string]: {
      score: number
      weightedScore: number
      notes?: string
      criteria: ScoreCriteria
    }
  }
}

export const REXXYEGN_CRITERIA: ScoreCriteria[] = [
  {
    id: 'team',
    name: 'Team Experience',
    description: 'Relevant experience and track record of the team members',
    weight: 20,
    maxScore: 5
  },
  {
    id: 'market',
    name: 'Market Potential',
    description: 'Size and growth potential of the target market',
    weight: 15,
    maxScore: 5
  },
  {
    id: 'innovation',
    name: 'Innovation',
    description: 'Novelty and uniqueness of the solution',
    weight: 15,
    maxScore: 5
  },
  {
    id: 'traction',
    name: 'Traction',
    description: 'Current progress and validation',
    weight: 15,
    maxScore: 5
  },
  {
    id: 'financials',
    name: 'Financial Viability',
    description: 'Realism of financial projections and funding needs',
    weight: 15,
    maxScore: 5
  },
  {
    id: 'impact',
    name: 'Social/Environmental Impact',
    description: 'Potential positive impact on society/environment',
    weight: 10,
    maxScore: 5
  },
  {
    id: 'scalability',
    name: 'Scalability',
    description: 'Potential for growth and expansion',
    weight: 10,
    maxScore: 5
  }
]

export function calculateProjectScore(results: ScoreResult[]): ProjectScore {
  let totalWeightedScore = 0
  let maxPossibleScore = 0
  
  const criteriaMap = REXXYEGN_CRITERIA.reduce((acc, criteria) => {
    acc[criteria.id] = criteria
    maxPossibleScore += criteria.weight
    return acc
  }, {} as Record<string, ScoreCriteria>)

  const criteriaScores: ProjectScore['criteria'] = {}

  REXXYEGN_CRITERIA.forEach(criteria => {
    const result = results.find(r => r.criteriaId === criteria.id)
    const score = result?.score || 0
    const weightedScore = (score / criteria.maxScore) * criteria.weight
    
    criteriaScores[criteria.id] = {
      score,
      weightedScore,
      notes: result?.notes,
      criteria
    }
    
    totalWeightedScore += weightedScore
  })

  return {
    total: parseFloat(totalWeightedScore.toFixed(2)),
    maxPossible: maxPossibleScore,
    criteria: criteriaScores
  }
}

export function getScoreRating(score: number): {
  label: string
  color: string
  description: string
} {
  if (score >= 90) return { 
    label: 'Excellent', 
    color: 'text-green-600 dark:text-green-400',
    description: 'Exceptional project with high potential and strong fundamentals'
  }
  if (score >= 75) return { 
    label: 'Very Good', 
    color: 'text-blue-600 dark:text-blue-400',
    description: 'Strong project with good potential and solid fundamentals'
  }
  if (score >= 60) return { 
    label: 'Good', 
    color: 'text-cyan-600 dark:text-cyan-400',
    description: 'Promising project with some areas for improvement'
  }
  if (score >= 40) return { 
    label: 'Fair', 
    color: 'text-amber-600 dark:text-amber-400',
    description: 'Project shows potential but has significant areas for improvement'
  }
  return { 
    label: 'Needs Work', 
    color: 'text-rose-600 dark:text-rose-400',
    description: 'Project requires substantial improvements before consideration'
  }
}
