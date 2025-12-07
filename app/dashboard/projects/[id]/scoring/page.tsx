"use client"

import { useParams, useRouter } from "next/navigation"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RexyyeignScoreCard } from "@/components/scoring/rexyyeign-score-card"
import { getProjectScores, saveProjectScores } from "@/lib/api/project-scores"
import { toast } from "@/components/ui/use-toast"

export default function ProjectScoringPage() {
  const params = useParams()
  const router = useRouter()
  const queryClient = useQueryClient()
  const projectId = params.id as string

  const { data: scores, isLoading } = useQuery({
    queryKey: ['project-scores', projectId],
    queryFn: () => getProjectScores(projectId)
  })

  const saveScores = useMutation({
    mutationFn: (scores: any) => saveProjectScores(projectId, scores),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['project-scores', projectId] })
      toast({
        title: "Scores saved successfully",
        description: "The project evaluation has been updated.",
      })
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to save scores. Please try again.",
        variant: "destructive"
      })
    }
  })

  if (isLoading) {
    return <div>Loading...</div>
  }

  return (
    <div className="container py-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Project Evaluation</h1>
          <p className="text-muted-foreground">
            Evaluate the project using the Rexyyeign Score Card
          </p>
        </div>
        <Button onClick={() => router.back()}>
          Back to Project
        </Button>
      </div>

      <RexyyeignScoreCard 
        projectId={projectId}
        initialScores={scores}
        onSave={saveScores.mutate}
        readOnly={false}
      />
    </div>
  )
}
