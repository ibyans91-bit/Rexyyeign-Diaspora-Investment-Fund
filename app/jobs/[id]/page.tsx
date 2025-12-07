"use client"

import { use } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { mockJobs } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Briefcase, DollarSign, Mail, ArrowLeft, CheckCircle, Calendar, Building } from "@/components/icons"
import { useAuth } from "@/lib/auth-context"
import Link from "next/link"

export default function JobDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const { user } = useAuth()
  const job = mockJobs.find((j) => j.id === id)

  if (!job) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">Job Not Found</h1>
          <Button onClick={() => router.push("/jobs")}>Back to Listings</Button>
        </div>
      </div>
    )
  }

  const daysAgo = Math.floor((Date.now() - new Date(job.postedDate).getTime()) / (1000 * 60 * 60 * 24))
  const timeAgo = daysAgo === 0 ? "Today" : daysAgo === 1 ? "1 day ago" : `${daysAgo} days ago`

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Button variant="ghost" onClick={() => router.back()} className="mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Job Listings
        </Button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-card border border-border rounded-lg p-6">
              <Badge variant="outline" className="capitalize mb-4">
                {job.type}
              </Badge>
              <h1 className="text-3xl font-bold mb-2">{job.title}</h1>
              <p className="text-xl text-muted-foreground mb-6">{job.company}</p>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span>{job.location}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                  <span>{job.salary}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Briefcase className="h-4 w-4 text-muted-foreground" />
                  <span className="capitalize">{job.type}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>Posted {timeAgo}</span>
                </div>
              </div>
            </div>

            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Building className="h-5 w-5" />
                  Job Description
                </h2>
                <p className="text-muted-foreground leading-relaxed">{job.description}</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold mb-4">Requirements</h2>
                <ul className="space-y-3">
                  {job.requirements.map((req, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{req}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-6 space-y-6">
                <div>
                  <h3 className="font-semibold mb-2 text-muted-foreground text-sm uppercase tracking-wide">Salary</h3>
                  <div className="text-2xl font-bold">{job.salary}</div>
                </div>

                <div className="border-t pt-6">
                  <h3 className="font-semibold mb-3 text-muted-foreground text-sm uppercase tracking-wide">Contact</h3>
                  <div className="flex items-start gap-2 text-sm">
                    <Mail className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
                    <a href={`mailto:${job.contactEmail}`} className="text-accent hover:underline break-all">
                      {job.contactEmail}
                    </a>
                  </div>
                </div>

                <div className="border-t pt-6 space-y-3">
                  {user ? (
                    <>
                      <Link href={`/messages?listingId=${job.id}&listingType=job`}>
                        <Button className="w-full">
                          <Mail className="h-4 w-4 mr-2" />
                          Message Employer
                        </Button>
                      </Link>
                      <Button variant="outline" className="w-full bg-transparent" asChild>
                        <a href={`mailto:${job.contactEmail}?subject=Application for ${job.title}`}>Apply via Email</a>
                      </Button>
                    </>
                  ) : (
                    <Link href="/login">
                      <Button className="w-full">Login to Apply</Button>
                    </Link>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
