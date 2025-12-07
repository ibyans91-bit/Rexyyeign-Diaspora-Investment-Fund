import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { LuxuryGood } from "@/lib/mock-data"
import Image from "next/image"

interface LuxuryGoodCardProps {
  item: LuxuryGood
}

export function LuxuryGoodCard({ item }: LuxuryGoodCardProps) {
  return (
    <Link href={`/luxury-goods/${item.id}`}>
      <Card className="group hover:shadow-lg transition-all duration-300 overflow-hidden cursor-pointer">
        <div className="relative aspect-square overflow-hidden bg-muted">
          <Image
            src={item.images[0] || "/placeholder.svg"}
            alt={item.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 right-3">
            <Badge className="capitalize bg-background/90 text-foreground hover:bg-background">{item.condition}</Badge>
          </div>
        </div>
        <CardContent className="p-5">
          <div className="mb-3">
            <Badge variant="outline" className="capitalize mb-2">
              {item.category}
            </Badge>
            <h3 className="text-lg font-semibold line-clamp-2 group-hover:text-accent transition-colors">
              {item.title}
            </h3>
          </div>

          <div className="space-y-1">
            <div className="text-2xl font-bold">${item.priceUSD.toLocaleString()}</div>
            <div className="text-sm text-muted-foreground">SLL {item.priceSLL.toLocaleString()}</div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
