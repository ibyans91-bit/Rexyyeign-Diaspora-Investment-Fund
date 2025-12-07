import { ScoreResult } from "@/lib/scoring/rexyyeign-score"

export async function getProjectScores(projectId: string): Promise<ScoreResult[]> {
  const response = await fetch(`/api/projects/${projectId}/scores`)
  if (!response.ok) {
    throw new Error('Failed to fetch project scores')
  }
  return response.json()
}

export async function saveProjectScores(projectId: string, scores: ScoreResult[]) {
  const response = await fetch(`/api/projects/${projectId}/scores`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ scores })
  })
  if (!response.ok) {
    throw new Error('Failed to save project scores')
  }
  return response.json()
}
