"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Briefcase,
  ArrowRight,
  Eye,
  Share2,
  Phone
} from "lucide-react"
import Link from "next/link"

export default function PublicDashboardPreview() {
  const [activeView, setActiveView] = useState<'dashboard' | 'jobs'>('dashboard')

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Rexyyeign Public Impact Dashboard
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Real-time tracking of job creation and investment impact across Sierra Leone
          </p>
          
          {/* View Toggle */}
          <div className="inline-flex rounded-lg border border-gray-200 bg-white p-1">
            <Button
              variant={activeView === 'dashboard' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveView('dashboard')}
              className="flex items-center gap-2"
            >
              <BarChart3 className="h-4 w-4" />
              Impact Dashboard
            </Button>
            <Button
              variant={activeView === 'jobs' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveView('jobs')}
              className="flex items-center gap-2"
            >
              <Briefcase className="h-4 w-4" />
              Job Listings
            </Button>
          </div>
        </div>

        {activeView === 'dashboard' ? (
          /* Dashboard Preview */
          <div className="space-y-8">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="relative overflow-hidden">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Jobs Created</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">247</div>
                  <p className="text-xs text-muted-foreground">Across all sectors</p>
                </CardContent>
                <div className="absolute top-0 right-0 h-16 w-16 bg-primary/10 rounded-full -mr-8 -mt-8" />
              </Card>

              <Card className="relative overflow-hidden">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Investment</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">$1.5M</div>
                  <p className="text-xs text-muted-foreground">Total funds raised</p>
                </CardContent>
                <div className="absolute top-0 right-0 h-16 w-16 bg-green-500/10 rounded-full -mr-8 -mt-8" />
              </Card>

              <Card className="relative overflow-hidden">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Jobs per $10K</CardTitle>
                  <BarChart3 className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">1.6</div>
                  <p className="text-xs text-muted-foreground">Efficiency metric</p>
                </CardContent>
                <div className="absolute top-0 right-0 h-16 w-16 bg-blue-500/10 rounded-full -mr-8 -mt-8" />
              </Card>

              <Card className="relative overflow-hidden">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Youth Employment</CardTitle>
                  <Briefcase className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">68%</div>
                  <p className="text-xs text-muted-foreground">Ages 18-35</p>
                </CardContent>
                <div className="absolute top-0 right-0 h-16 w-16 bg-purple-500/10 rounded-full -mr-8 -mt-8" />
              </Card>
            </div>

            {/* Sectors Overview */}
            <Card>
              <CardHeader>
                <CardTitle>Economic Sectors Impact</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
                  {[
                    { name: 'Technology', jobs: 45, color: 'bg-blue-500' },
                    { name: 'Telecom', jobs: 59, color: 'bg-cyan-500' },
                    { name: 'Agriculture', jobs: 35, color: 'bg-green-500' },
                    { name: 'Health', jobs: 25, color: 'bg-red-500' },
                    { name: 'Education', jobs: 20, color: 'bg-purple-500' },
                    { name: 'Real Estate', jobs: 30, color: 'bg-orange-500' },
                    { name: 'Automobile', jobs: 20, color: 'bg-yellow-500' },
                    { name: 'Services', jobs: 13, color: 'bg-pink-500' }
                  ].map((sector) => (
                    <div key={sector.name} className="text-center p-4 border rounded-lg">
                      <div className={`w-3 h-3 ${sector.color} rounded-full mx-auto mb-2`} />
                      <div className="font-semibold text-sm">{sector.jobs}</div>
                      <div className="text-xs text-muted-foreground">{sector.name}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Payment Tracking */}
            <Card>
              <CardHeader>
                <CardTitle>Payment Tracking Methods</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center gap-3 p-4 border rounded-lg">
                    <div className="w-3 h-3 bg-green-500 rounded-full" />
                    <div>
                      <div className="font-medium">On-chain Payroll</div>
                      <div className="text-sm text-muted-foreground">4 projects • 40%</div>
                    </div>
                    <Badge variant="outline" className="text-green-600">Verified</Badge>
                  </div>
                  <div className="flex items-center gap-3 p-4 border rounded-lg">
                    <div className="w-3 h-3 bg-orange-500 rounded-full" />
                    <div>
                      <div className="font-medium">Orange Money</div>
                      <div className="text-sm text-muted-foreground">3 projects • 30%</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 border rounded-lg">
                    <div className="w-3 h-3 bg-blue-500 rounded-full" />
                    <div>
                      <div className="font-medium">Africell Money</div>
                      <div className="text-sm text-muted-foreground">3 projects • 30%</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          /* Jobs Preview */
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Available Job Opportunities</h2>
              <p className="text-gray-600">Browse current openings across Sierra Leone</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: 'Software Developer',
                  company: 'Freetown Tech Hub',
                  location: 'Freetown',
                  type: 'Full-time',
                  category: 'Technology'
                },
                {
                  title: 'Network Engineer',
                  company: 'Sierra Telecom',
                  location: 'Freetown',
                  type: 'Full-time',
                  category: 'Telecommunications'
                },
                {
                  title: 'Agricultural Officer',
                  company: 'Green Farms SL',
                  location: 'Makeni',
                  type: 'Full-time',
                  category: 'Agriculture'
                },
                {
                  title: 'Healthcare Assistant',
                  company: 'Community Health Center',
                  location: 'Bo',
                  type: 'Full-time',
                  category: 'Health'
                },
                {
                  title: 'Sales Executive',
                  company: 'AutoWorld Sierra Leone',
                  location: 'Freetown',
                  type: 'Full-time',
                  category: 'Automobile'
                },
                {
                  title: 'Property Manager',
                  company: 'Sierra Properties',
                  location: 'Freetown',
                  type: 'Full-time',
                  category: 'Real Estate'
                }
              ].map((job, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <Badge variant="outline">{job.category}</Badge>
                      <Badge>{job.type}</Badge>
                    </div>
                    <CardTitle className="text-lg">{job.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <p className="font-medium text-blue-600">{job.company}</p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Phone className="h-4 w-4" />
                        {job.location}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-12 text-center">
          <Card className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-0">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">
                Access Full Dashboard Features
              </h2>
              <p className="mb-6 opacity-90">
                Get detailed analytics, real-time updates, and comprehensive impact tracking
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/impact-dashboard">
                  <Button size="lg" variant="secondary" className="flex items-center gap-2">
                    <Eye className="h-5 w-5" />
                    View Complete Dashboard
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/jobs">
                  <Button size="lg" variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/20">
                    <Briefcase className="h-5 w-5 mr-2" />
                    Browse All Jobs
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
