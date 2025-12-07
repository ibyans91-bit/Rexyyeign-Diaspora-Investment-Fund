import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import type { CarListing } from "@/lib/mock-data"
import { Calendar, Gauge } from "@/components/icons"
import Image from "next/image"

interface CarCardProps {
  listing: CarListing
}

export function CarCard({ listing }: CarCardProps) {
  return (
    <Link href={`/cars/${listing.id}`}>
      <Card className="group hover:shadow-lg transition-all duration-300 overflow-hidden cursor-pointer">
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <Image
            src={listing.images[0] || "/placeholder.svg"}
            alt={`${listing.year} ${listing.make} ${listing.model}`}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <CardContent className="p-5">
          <div className="mb-3">
            <h3 className="text-lg font-semibold line-clamp-1 group-hover:text-accent transition-colors">
              {listing.year} {listing.make} {listing.model}
            </h3>
          </div>

          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              <span>{listing.year}</span>
            </div>
            <div className="flex items-center gap-1">
              <Gauge className="h-4 w-4" />
              <span>{listing.mileage.toLocaleString()} mi</span>
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-2xl font-bold">${listing.priceUSD.toLocaleString()}</div>
            <div className="text-sm text-muted-foreground">SLL {listing.priceSLL.toLocaleString()}</div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
