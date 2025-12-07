import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import type { EntrepreneurProfile } from "@/lib/mock-data"
import Image from "next/image"

interface EntrepreneurCardProps {
  entrepreneur: EntrepreneurProfile
}

export function EntrepreneurCard({ entrepreneur }: EntrepreneurCardProps) {
  const progress = (entrepreneur.fundingRaised / entrepreneur.fundingGoal) * 100

  return (
    <Link href={`/luxury-goods/${entrepreneur.id}`}>
      <Card className="group hover:shadow-lg transition-all duration-300 overflow-hidden cursor-pointer">
        <div className="relative aspect-square overflow-hidden bg-muted">
          <Image
            src={entrepreneur.images[0] || "/placeholder.svg"}
            alt={entrepreneur.businessName}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 right-3">
            <Badge className="capitalize bg-background/90 text-foreground hover:bg-background">
              {entrepreneur.businessType}
            </Badge>
          </div>
        </div>
        <CardContent className="p-5">
          <div className="mb-3">
            <h3 className="text-lg font-semibold line-clamp-2 group-hover:text-accent transition-colors">
              {entrepreneur.businessName}
            </h3>
            <p className="text-sm text-muted-foreground">{entrepreneur.entrepreneurName}</p>
            <p className="text-sm text-muted-foreground">{entrepreneur.location}</p>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Raised: ${entrepreneur.fundingRaised}</span>
              <span>Goal: ${entrepreneur.fundingGoal}</span>
            </div>
            <Progress value={progress} className="h-2" />
            <div className="text-sm text-muted-foreground">
              {Math.round(progress)}% funded
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}