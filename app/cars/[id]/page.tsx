"use client"

import { use } from "react"
import { useRouter } from "next/navigation"
import { mockCars } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar, Gauge, Mail, Phone, ArrowLeft } from "@/components/icons"
import Image from "next/image"
import { useAuth } from "@/lib/auth-context"
import Link from "next/link"

export default function CarDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const { user } = useAuth()
  const listing = mockCars.find((l) => l.id === id)

  if (!listing) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">Vehicle Not Found</h1>
          <Button onClick={() => router.push("/cars")}>Back to Listings</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Button variant="ghost" onClick={() => router.back()} className="mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image */}
            <div className="relative aspect-[16/10] rounded-lg overflow-hidden bg-muted">
              <Image
                src={listing.images[0] || "/placeholder.svg"}
                alt={`${listing.year} ${listing.make} ${listing.model}`}
                fill
                className="object-cover"
              />
            </div>

            {/* Details */}
            <div>
              <h1 className="text-3xl font-bold mb-4">
                {listing.year} {listing.make} {listing.model}
              </h1>

              <div className="flex items-center gap-6 mb-6">
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-muted-foreground" />
                  <span className="font-medium">{listing.year}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Gauge className="h-5 w-5 text-muted-foreground" />
                  <span className="font-medium">{listing.mileage.toLocaleString()} miles</span>
                </div>
              </div>

              <div className="mb-6">
                <h2 className="text-xl font-semibold mb-3">Description</h2>
                <p className="text-muted-foreground leading-relaxed">{listing.description}</p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-6 space-y-6">
                <div className="space-y-1">
                  <div className="text-3xl font-bold">${listing.priceUSD.toLocaleString()}</div>
                  <div className="text-sm text-muted-foreground">SLL {listing.priceSLL.toLocaleString()}</div>
                </div>

                <div className="space-y-3">
                  <h3 className="font-semibold">Contact Seller</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">Name:</span>
                      <span className="text-muted-foreground">{listing.sellerName}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">{listing.sellerEmail}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">{listing.sellerPhone}</span>
                    </div>
                  </div>
                </div>

                {user ? (
                  <Link href={`/messages?listingId=${listing.id}&listingType=car`}>
                    <Button className="w-full">Send Message</Button>
                  </Link>
                ) : (
                  <Link href="/login">
                    <Button className="w-full">Login to Contact</Button>
                  </Link>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
