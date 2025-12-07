"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { 
  calculateProjectScore, 
  getScoreRating, 
  type ScoreResult,
  REXXYEGN_CRITERIA
} from "@/lib/scoring/rexyyeign-score"

interface RexyyeignScoreCardProps {
  projectId: string
  initialScores?: ScoreResult[]
  onSave?: (scores: ScoreResult[]) => Promise<void>
  readOnly?: boolean
}

export function RexyyeignScoreCard({ 
  projectId, 
  initialScores = [], 
  onSave,
  readOnly = false
}: RexyyeignScoreCardProps) {
  const [scores, setScores] = useState<ScoreResult[]>(() => 
    initialScores.length 
      ? initialScores 
      : REXXYEGN_CRITERIA.map(criteria => ({
          criteriaId: criteria.id,
          score: 0,
          notes: ''
        }))
  )
  const [isSaving, setIsSaving] = useState(false)

  const scoreResult = calculateProjectScore(scores)
  const rating = getScoreRating((scoreResult.total / scoreResult.maxPossible) * 100)

  const handleScoreChange = (criteriaId: string, value: number) => {
    setScores(prev => 
      prev.map(score => 
        score.criteriaId === criteriaId 
          ? { ...score, score: value } 
          : score
      )
    )
  }

  const handleNotesChange = (criteriaId: string, notes: string) => {
    setScores(prev => 
      prev.map(score => 
        score.criteriaId === criteriaId 
          ? { ...score, notes } 
          : score
      )
    )
  }

  const handleSave = async () => {
    if (!onSave) return
    
    try {
      setIsSaving(true)
      await onSave(scores)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <Card className="border-2 border-foreground/10">
      <CardHeader className="bg-muted/50">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-2xl font-bold">Rexyyeign Score Card</CardTitle>
            <p className="text-sm text-muted-foreground">
              Comprehensive project evaluation metrics
            </p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold" style={{ color: rating.color }}>
              {Math.round((scoreResult.total / scoreResult.maxPossible) * 100)}/100
            </div>
            <div className={`text-sm font-medium ${rating.color}`}>
              {rating.label}
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-6 space-y-6">
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">
            {rating.description}
          </p>
        </div>

        <div className="space-y-6">
          {REXXYEGN_CRITERIA.map((criteria) => {
            const score = scores.find(s => s.criteriaId === criteria.id)?.score || 0
            const notes = scores.find(s => s.criteriaId === criteria.id)?.notes || ''
            
            return (
              <div key={criteria.id} className="space-y-2">
                <div className="flex justify-between">
                  <Label htmlFor={criteria.id} className="font-medium">
                    {criteria.name}
                    <p className="text-xs text-muted-foreground font-normal">
                      {criteria.description}
                    </p>
                  </Label>
                  <span className="text-sm font-medium">
                    {score} / {criteria.maxScore}
                  </span>
                </div>
                
                {!readOnly && (
                  <Slider
                    id={criteria.id}
                    value={[score]}
                    onValueChange={([value]) => handleScoreChange(criteria.id, value)}
                    min={0}
                    max={criteria.maxScore}
                    step={0.5}
                    className="py-4"
                  />
                )}

                <Textarea
                  placeholder={`Notes about ${criteria.name.toLowerCase()}`}
                  value={notes}
                  onChange={(e) => handleNotesChange(criteria.id, e.target.value)}
                  className="min-h-[60px]"
                  readOnly={readOnly}
                />
              </div>
            )
          })}
        </div>

        {!readOnly && onSave && (
          <div className="flex justify-end pt-2">
            <Button 
              onClick={handleSave} 
              disabled={isSaving}
            >
              {isSaving ? 'Saving...' : 'Save Evaluation'}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
