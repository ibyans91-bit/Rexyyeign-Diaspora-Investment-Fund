"use client"

import { use } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Header } from "@/components/header"
import { mockRealEstate } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Bed, Bath, Maximize, MapPin, Mail, Phone, ArrowLeft, TrendingUp } from "lucide-react"
import Image from "next/image"
import { useAuth } from "@/lib/auth-context"
import Link from "next/link"
import { InvestmentModal } from "@/components/investment-modal"

export default function RealEstateDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const searchParams = useSearchParams()
  const { user } = useAuth()
  const listing = mockRealEstate.find((l) => l.id === id)
  const isDiasporaInvestor = user?.roles?.includes("diaspora-investor")
  const defaultTab = searchParams.get('tab') || 'details'

  if (!listing) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">Property Not Found</h1>
          <Button onClick={() => router.push("/real-estate")}>Back to Listings</Button>
        </div>
      </div>
    )
  }

  const handleInvest = (amount: number, message: string) => {
    // Handle investment logic here
    console.log(`Investing ${amount} USDC in property ${listing.id}:`, message)
    // You would typically make an API call here to process the investment
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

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
              <Image src={listing.images[0] || "/placeholder.svg"} alt={listing.title} fill className="object-cover" />
              {listing.investmentEnabled && (
                <div className="absolute top-4 left-4">
                  <Badge className="bg-green-600 text-white hover:bg-green-700">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    Investment Opportunity
                  </Badge>
                </div>
              )}
            </div>

            {/* Property Details */}
            <div>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold mb-2">{listing.title}</h1>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{listing.location}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Badge className="capitalize">{listing.type}</Badge>
                  {listing.investmentEnabled && (
                    <Badge className="bg-green-600 text-white hover:bg-green-700">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      Investment
                    </Badge>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-6 mb-6">
                <div className="flex items-center gap-2">
                  <Bed className="h-5 w-5 text-muted-foreground" />
                  <span className="font-medium">{listing.bedrooms} Bedrooms</span>
                </div>
                <div className="flex items-center gap-2">
                  <Bath className="h-5 w-5 text-muted-foreground" />
                  <span className="font-medium">{listing.bathrooms} Bathrooms</span>
                </div>
                <div className="flex items-center gap-2">
                  <Maximize className="h-5 w-5 text-muted-foreground" />
                  <span className="font-medium">{listing.size.toLocaleString()} sqft</span>
                </div>
              </div>

              {/* Tabs */}
              <Tabs defaultValue={defaultTab} className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="details">Property Details</TabsTrigger>
                  {listing.investmentEnabled && isDiasporaInvestor && (
                    <TabsTrigger value="investment">Investment</TabsTrigger>
                  )}
                </TabsList>

                <TabsContent value="details" className="mt-6">
                  <div className="mb-6">
                    <h2 className="text-xl font-semibold mb-3">Description</h2>
                    <p className="text-muted-foreground leading-relaxed">{listing.description}</p>
                  </div>

                  {listing.features && listing.features.length > 0 && (
                    <div className="mb-6">
                      <h2 className="text-xl font-semibold mb-3">Features</h2>
                      <div className="grid grid-cols-2 gap-2">
                        {listing.features.map((feature, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-accent rounded-full" />
                            <span className="text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </TabsContent>

                {listing.investmentEnabled && isDiasporaInvestor && (
                  <TabsContent value="investment" className="mt-6">
                    <div className="space-y-6">
                      <div>
                        <h2 className="text-xl font-semibold mb-3">Investment Opportunity</h2>
                        <div className="grid md:grid-cols-2 gap-4">
                          <Card>
                            <CardContent className="p-4">
                              <div className="text-sm text-muted-foreground mb-1">Expected Annual Return</div>
                              <div className="text-2xl font-bold text-green-600">{listing.expectedReturn}%</div>
                            </CardContent>
                          </Card>
                          <Card>
                            <CardContent className="p-4">
                              <div className="text-sm text-muted-foreground mb-1">Investment Term</div>
                              <div className="text-2xl font-bold">{listing.investmentTerm} months</div>
                            </CardContent>
                          </Card>
                          <Card>
                            <CardContent className="p-4">
                              <div className="text-sm text-muted-foreground mb-1">Minimum Investment</div>
                              <div className="text-2xl font-bold">${listing.minInvestment}</div>
                            </CardContent>
                          </Card>
                          <Card>
                            <CardContent className="p-4">
                              <div className="text-sm text-muted-foreground mb-1">Funding Progress</div>
                              <div className="text-lg font-bold">
                                ${listing.investmentRaised?.toLocaleString()} / ${listing.investmentGoal?.toLocaleString()}
                              </div>
                              {listing.investmentRaised && listing.investmentGoal && (
                                <div className="mt-2">
                                  <div className="w-full bg-secondary rounded-full h-2">
                                    <div
                                      className="bg-green-600 h-2 rounded-full"
                                      style={{ width: `${(listing.investmentRaised / listing.investmentGoal) * 100}%` }}
                                    />
                                  </div>
                                  <div className="text-xs text-muted-foreground mt-1">
                                    {Math.round((listing.investmentRaised / listing.investmentGoal) * 100)}% funded
                                  </div>
                                </div>
                              )}
                            </CardContent>
                          </Card>
                        </div>
                      </div>

                      <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800">
                        <h3 className="font-semibold mb-2 text-blue-800 dark:text-blue-200">Investment Benefits</h3>
                        <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
                          <li>• Secure real estate investment in Sierra Leone</li>
                          <li>• Regular rental income distributions</li>
                          <li>• Property appreciation potential</li>
                          <li>• Professional property management included</li>
                        </ul>
                      </div>

                      <div className="flex justify-center">
                        <InvestmentModal
                          project={{
                            id: listing.id,
                            title: listing.title,
                            entrepreneur: listing.sellerName,
                            fundingGoal: listing.investmentGoal || 0,
                            fundingRaised: listing.investmentRaised || 0,
                            description: listing.description,
                            category: "Real Estate"
                          }}
                          onInvest={handleInvest}
                        />
                      </div>
                    </div>
                  </TabsContent>
                )}
              </Tabs>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-6 space-y-6">
                <div>
                  <div className="text-3xl font-bold mb-1">${listing.price.toLocaleString()}</div>
                  {listing.type === "rent" && <p className="text-sm text-muted-foreground">per month</p>}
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
                  <Link href={`/messages?listingId=${listing.id}&listingType=real-estate`}>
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
