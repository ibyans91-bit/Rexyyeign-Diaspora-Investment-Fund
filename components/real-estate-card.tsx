import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { RealEstateListing } from "@/lib/mock-data"
import { Bed, Bath, Maximize, TrendingUp } from "@/components/icons"
import Image from "next/image"
import { useAuth } from "@/lib/auth-context"

interface RealEstateCardProps {
  listing: RealEstateListing
}

export function RealEstateCard({ listing }: RealEstateCardProps) {
  const { user } = useAuth()
  const isDiasporaInvestor = user?.roles?.includes("diaspora-investor")
  
  return (
    <Card className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
      <Link href={`/real-estate/${listing.id}`}>
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <Image
            src={listing.images[0] || "/placeholder.svg"}
            alt={listing.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 right-3 flex gap-2">
            <Badge className="capitalize bg-background/90 text-foreground hover:bg-background">{listing.type}</Badge>
            {listing.investmentEnabled && (
              <Badge className="bg-green-600 text-white hover:bg-green-700">
                <TrendingUp className="h-3 w-3 mr-1" />
                Investment
              </Badge>
            )}
          </div>
          <div className="absolute top-3 left-3">
            <Badge variant="secondary" className="bg-background/90 text-foreground hover:bg-background">
              {listing.district}
            </Badge>
          </div>
        </div>
      </Link>
      
      <CardContent className="p-5">
        <Link href={`/real-estate/${listing.id}`}>
          <div className="mb-2">
            <h3 className="text-lg font-semibold line-clamp-1 group-hover:text-accent transition-colors">
              {listing.title}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-1">{listing.location}</p>
          </div>

          <div className="mb-3">
            <Badge variant="outline" className="text-xs capitalize">
              {listing.furnished}
            </Badge>
          </div>

          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
            {listing.bedrooms > 0 && (
              <div className="flex items-center gap-1">
                <Bed className="h-4 w-4" />
                <span>{listing.bedrooms}</span>
              </div>
            )}
            <div className="flex items-center gap-1">
              <Bath className="h-4 w-4" />
              <span>{listing.bathrooms}</span>
            </div>
            <div className="flex items-center gap-1">
              <Maximize className="h-4 w-4" />
              <span>{listing.size.toLocaleString()} sqft</span>
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold">${listing.priceUSD.toLocaleString()}</span>
              {listing.type === "rent" && <span className="text-sm text-muted-foreground">/year</span>}
            </div>
            <div className="text-sm text-muted-foreground">SLL {listing.priceSLL.toLocaleString()}</div>
            
            {listing.investmentEnabled && (
              <div className="mt-2 p-2 bg-green-50 dark:bg-green-950/20 rounded-md border border-green-200 dark:border-green-800">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-green-700 dark:text-green-300 font-medium">
                    {listing.expectedReturn}% ROI
                  </span>
                  <span className="text-green-600 dark:text-green-400">
                    Min: ${listing.minInvestment}
                  </span>
                </div>
                {listing.investmentRaised && listing.investmentGoal && (
                  <div className="mt-1">
                    <div className="w-full bg-green-100 dark:bg-green-900/30 rounded-full h-1.5">
                      <div
                        className="bg-green-600 h-1.5 rounded-full"
                        style={{ width: `${(listing.investmentRaised / listing.investmentGoal) * 100}%` }}
                      />
                    </div>
                    <div className="text-xs text-green-600 dark:text-green-400 mt-1">
                      ${listing.investmentRaised.toLocaleString()} / ${listing.investmentGoal.toLocaleString()} raised
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </Link>

        {listing.investmentEnabled && isDiasporaInvestor && (
          <div className="mt-3 pt-3 border-t">
            <Link href={`/real-estate/${listing.id}?tab=investment`}>
              <Button size="sm" className="w-full">
                <TrendingUp className="h-4 w-4 mr-2" />
                Invest Now
              </Button>
            </Link>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
