"use client"

import { use } from "react"
import { useRouter } from "next/navigation"
import { mockEntrepreneurs, mockEntrepreneurUpdates, mockContributions } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, Heart, MessageCircle, Share2 } from "lucide-react"
import Image from "next/image"
import { ContributionModal } from "@/components/contribution-modal"

export default function EntrepreneurDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const entrepreneur = mockEntrepreneurs.find((e) => e.id === id)

  if (!entrepreneur) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">Entrepreneur Not Found</h1>
          <Button onClick={() => router.push("/luxury-goods")}>Back to Entrepreneurs</Button>
        </div>
      </div>
    )
  }

  const updates = mockEntrepreneurUpdates.filter(u => u.entrepreneurId === id)
  const contributions = mockContributions.filter(c => c.entrepreneurId === id)
  const progress = (entrepreneur.fundingRaised / entrepreneur.fundingGoal) * 100

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Button variant="ghost" onClick={() => router.back()} className="mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Hero Section */}
            <Card>
              <div className="relative aspect-video overflow-hidden rounded-t-lg bg-muted">
                <Image
                  src={entrepreneur.images[0] || "/placeholder.svg"}
                  alt={entrepreneur.businessName}
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-3xl font-bold mb-2">{entrepreneur.businessName}</h1>
                    <p className="text-lg text-muted-foreground mb-2">by {entrepreneur.entrepreneurName}</p>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">{entrepreneur.location}</Badge>
                      <Badge variant="outline" className="capitalize">{entrepreneur.businessType}</Badge>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Heart className="h-4 w-4 mr-2" />
                      Follow
                    </Button>
                    <Button variant="outline" size="sm">
                      <Share2 className="h-4 w-4 mr-2" />
                      Share
                    </Button>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>${entrepreneur.fundingRaised} raised</span>
                      <span>${entrepreneur.fundingGoal} goal</span>
                    </div>
                    <Progress value={progress} className="h-3" />
                    <div className="text-sm text-muted-foreground mt-1">
                      {Math.round(progress)}% funded • {contributions.length} supporters
                    </div>
                  </div>

                  <ContributionModal entrepreneur={entrepreneur} />
                </div>
              </CardContent>
            </Card>

            {/* Business Story */}
            <Card>
              <CardHeader>
                <CardTitle>About {entrepreneur.businessName}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {entrepreneur.businessStory}
                </p>
              </CardContent>
            </Card>

            {/* Updates */}
            {updates.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Latest Updates</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {updates.map((update) => (
                    <div key={update.id}>
                      <h4 className="font-semibold mb-2">{update.title}</h4>
                      <p className="text-muted-foreground mb-3">{update.content}</p>
                      {update.images && update.images.length > 0 && (
                        <div className="grid grid-cols-2 gap-2 mb-3">
                          {update.images.map((img, idx) => (
                            <div key={idx} className="relative aspect-square overflow-hidden rounded-lg bg-muted">
                              <Image
                                src={img}
                                alt={`Update ${idx + 1}`}
                                fill
                                className="object-cover"
                              />
                            </div>
                          ))}
                        </div>
                      )}
                      <div className="text-sm text-muted-foreground">
                        {new Date(update.created_at).toLocaleDateString()}
                      </div>
                      <Separator className="mt-4" />
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Campaign Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Raised</span>
                  <span className="font-semibold">${entrepreneur.fundingRaised}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Goal</span>
                  <span className="font-semibold">${entrepreneur.fundingGoal}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Supporters</span>
                  <span className="font-semibold">{contributions.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Days Left</span>
                  <span className="font-semibold">Ongoing</span>
                </div>
              </CardContent>
            </Card>

            {/* Recent Contributors */}
            {contributions.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Recent Supporters</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {contributions.slice(0, 5).map((contrib) => (
                      <div key={contrib.id} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-xs font-semibold">
                            ${contrib.amountUSD}
                          </div>
                          <span className="text-sm">Anonymous</span>
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {new Date(contrib.created_at).toLocaleDateString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Contact */}
            <Card>
              <CardHeader>
                <CardTitle>Have Questions?</CardTitle>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Send Message
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
