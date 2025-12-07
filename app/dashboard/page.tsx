"use client"
import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import { LoadingState, LoadingCard } from "@/components/ui/loading"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { mockRealEstate, mockCars, mockLuxuryGoods, mockJobs, mockMessages, mockEntrepreneurs, mockContributions } from "@/lib/mock-data"
import { Building2, Car, Gem, Briefcase, MessageSquare, GraduationCap, Heart, Sprout, TrendingUp, DollarSign, Plus } from "@/components/icons"
import Link from "next/link"
import dynamic from "next/dynamic"
import { useReadContract } from "wagmi"
import { usePrivy } from "@privy-io/react-auth"
import { USDC_ADDRESS, ERC20_ABI } from "@/lib/contracts"
import { formatUnits } from "viem"
import { CreateProjectModal } from "@/components/create-project-modal"

const DashboardWrapper = dynamic(() => import("@/components/dashboard-wrapper").then(mod => ({ default: mod.DashboardWrapper })), {
  loading: () => <div>Loading dashboard...</div>,
  ssr: false
})

const AIDashboard = dynamic(() => import("@/components/ai/ai-dashboard").then(mod => ({ default: mod.AIDashboard })), {
  loading: () => <div>Loading AI dashboard...</div>,
  ssr: false
})

function USDCBalanceWrapper() {
  const { user } = usePrivy()
  const address = user?.wallet?.address

  const { data: balance } = useReadContract({
    address: USDC_ADDRESS,
    abi: ERC20_ABI,
    functionName: 'balanceOf',
    args: [address as `0x${string}`],
    query: {
      enabled: !!address
    }
  })

  return (
    <>
      <div className="text-2xl font-bold">
        {balance ? parseFloat(formatUnits(balance as bigint, 6)).toLocaleString() : '0.00'}
      </div>
      <p className="text-xs text-muted-foreground mt-1">USDC Available</p>
    </>
  )
}

function InvestorDashboard({ userContributions, userMessages, unreadMessages }: any) {
  const { user } = useAuth()

  const totalInvested = userContributions.reduce((sum: number, contrib: any) => sum + contrib.amountUSD, 0)
  const activeInvestments = userContributions.filter((c: any) => c.status === 'completed').length

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight mb-2">Investor Dashboard</h1>
          <p className="text-lg text-muted-foreground">Welcome back, {user?.full_name}</p>
          <div className="flex gap-2 mt-2">
            {user?.roles?.map((role: string) => (
              <Badge key={role} variant="outline" className="capitalize">{role.replace('-', ' ')}</Badge>
            ))}
          </div>
        </div>

        {/* Investment Overview */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-muted-foreground" />
                Wallet Balance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <USDCBalanceWrapper />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
                Active Investments
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeInvestments}</div>
              <p className="text-xs text-muted-foreground mt-1">Projects supported</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-muted-foreground" />
                Education Projects
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {userContributions.filter((c: any) => (mockEntrepreneurs.find(e => e.id === c.entrepreneurId)?.businessType as string) === 'education' || c.entrepreneurId.includes('edu')).length}
              </div>
              <p className="text-xs text-muted-foreground mt-1">Education projects</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-muted-foreground" />
                Messages
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{userMessages.length}</div>
              <p className="text-xs text-muted-foreground mt-1">{unreadMessages} Unread</p>
            </CardContent>
          </Card>
        </div>

        {/* Investment Opportunities */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Link href="/agriculture">
            <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
              <CardContent className="p-6">
                <div className="bg-accent/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <Sprout className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Agriculture</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-2">
                  Smart irrigation, digital marketplaces, climate-smart farming.
                </p>
                <div className="text-xs text-accent font-medium">High Impact • Food Security</div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/real-estate">
            <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
              <CardContent className="p-6">
                <div className="bg-accent/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <Building2 className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Real Estate</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-2">
                  Urban development in Freetown, Bo, Kenema. Tourism properties.
                </p>
                <div className="text-xs text-accent font-medium">Growing Markets • Long-term</div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/education">
            <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
              <CardContent className="p-6">
                <div className="bg-accent/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <GraduationCap className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Education</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-2">
                  Edtech, school infrastructure, skill development programs.
                </p>
                <div className="text-xs text-accent font-medium">Youth Development • Digital</div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/health">
            <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
              <CardContent className="p-6">
                <div className="bg-accent/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <Heart className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Healthcare</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-2">
                  Telemedicine, primary healthcare, wellness services.
                </p>
                <div className="text-xs text-accent font-medium">Universal Coverage • Innovation</div>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Additional Sectors */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Link href="/jobs">
            <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
              <CardContent className="p-6">
                <div className="bg-accent/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <Briefcase className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Jobs & Employment</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-2">
                  Workforce development, job creation initiatives.
                </p>
                <div className="text-xs text-accent font-medium">Economic Growth • Skills</div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/luxury-goods">
            <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
              <CardContent className="p-6">
                <div className="bg-accent/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <Gem className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Luxury Goods</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-2">
                  Premium leather, jewelry, collectibles market.
                </p>
                <div className="text-xs text-accent font-medium">Premium Market • Export</div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/cars">
            <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
              <CardContent className="p-6">
                <div className="bg-accent/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <Car className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Automotive</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-2">
                  Electric vehicles, manufacturing, mobility solutions.
                </p>
                <div className="text-xs text-accent font-medium">Green Mobility • Growth</div>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Job Opportunities */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Briefcase className="h-5 w-5" />
              Job Opportunities
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockJobs.slice(0, 3).map((job) => (
                <div key={job.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h4 className="font-semibold">{job.title}</h4>
                    <p className="text-sm text-muted-foreground">{job.company} • {job.location}</p>
                    <p className="text-sm text-muted-foreground">{job.salary}</p>
                  </div>
                  <Link href={`/jobs/${job.id}`}>
                    <Button size="sm">Apply Now</Button>
                  </Link>
                </div>
              ))}
            </div>
            <div className="mt-4 text-center">
              <Link href="/jobs">
                <Button variant="outline">View All Jobs</Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* AI Investment Intelligence */}
        <AIDashboard userId={user?.id || ''} />

        {/* Recent Investments */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Investments</CardTitle>
          </CardHeader>
          <CardContent>
            {userContributions.length > 0 ? (
              <div className="space-y-3">
                {userContributions.slice(0, 5).map((contribution: any) => {
                  const entrepreneur = mockEntrepreneurs.find(e => e.id === contribution.entrepreneurId)
                  return (
                    <div key={contribution.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div>
                        <p className="font-medium text-sm">{entrepreneur?.businessName || 'Unknown Project'}</p>
                        <p className="text-xs text-muted-foreground">{contribution.amountUSD} USDC • {contribution.status}</p>
                      </div>
                      <Badge variant={contribution.status === 'completed' ? 'default' : 'secondary'}>
                        {contribution.status}
                      </Badge>
                    </div>
                  )
                })}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground text-center py-8">No investments yet. Start exploring opportunities above!</p>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}

function SellerDashboard({ userRealEstate, userCars, userLuxuryGoods, userJobs, userMessages, unreadMessages }: any) {
  const { user } = useAuth()
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight mb-2">Dashboard</h1>
          <p className="text-lg text-muted-foreground">Welcome back, {user?.full_name}</p>
          <div className="flex gap-2 mt-2">
            {user?.roles?.map((role: string) => (
              <Badge key={role} variant="outline" className="capitalize">{role.replace('-', ' ')}</Badge>
            ))}
            <Button onClick={() => setIsCreateModalOpen(true)} className="ml-auto" size="sm">
              <Plus className="mr-2 h-4 w-4" /> Create Project
            </Button>
          </div>
        </div>

        <CreateProjectModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Building2 className="h-4 w-4 text-muted-foreground" />
                Real Estate
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{userRealEstate.length}</div>
              <p className="text-xs text-muted-foreground mt-1">Active Listings</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Car className="h-4 w-4 text-muted-foreground" />
                Vehicles
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{userCars.length}</div>
              <p className="text-xs text-muted-foreground mt-1">Active Listings</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Gem className="h-4 w-4 text-muted-foreground" />
                Luxury Goods
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{userLuxuryGoods.length}</div>
              <p className="text-xs text-muted-foreground mt-1">Active Listings</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-muted-foreground" />
                Messages
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{userMessages.length}</div>
              <p className="text-xs text-muted-foreground mt-1">{unreadMessages} Unread</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-3">
              <Link href="/messages">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  View Messages
                </Button>
              </Link>
              <Link href="/real-estate">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Building2 className="h-4 w-4 mr-2" />
                  Browse Real Estate
                </Button>
              </Link>
              <Link href="/cars">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Car className="h-4 w-4 mr-2" />
                  Browse Cars
                </Button>
              </Link>
              <Link href="/luxury-goods">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Gem className="h-4 w-4 mr-2" />
                  Browse Luxury Goods
                </Button>
              </Link>
              <Link href="/jobs">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Briefcase className="h-4 w-4 mr-2" />
                  Browse Jobs
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-3">
              <Link href="/messages">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  View Messages
                </Button>
              </Link>
              <Link href="/real-estate">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Building2 className="h-4 w-4 mr-2" />
                  Browse Real Estate
                </Button>
              </Link>
              <Link href="/cars">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Car className="h-4 w-4 mr-2" />
                  Browse Cars
                </Button>
              </Link>
              <Link href="/luxury-goods">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Gem className="h-4 w-4 mr-2" />
                  Browse Luxury Goods
                </Button>
              </Link>
              <Link href="/jobs">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Briefcase className="h-4 w-4 mr-2" />
                  Browse Jobs
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            {userMessages.length > 0 ? (
              <div className="space-y-3">
                {userMessages.slice(0, 5).map((message: any) => (
                  <div key={message.id} className="flex items-start justify-between p-3 bg-muted rounded-lg">
                    <div>
                      <p className="font-medium text-sm">{message.subject}</p>
                      <p className="text-xs text-muted-foreground">{message.timestamp.toLocaleDateString()}</p>
                    </div>
                    {!message.read && message.toId === user?.id && <Badge variant="default">New</Badge>}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground text-center py-8">No recent activity</p>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}

export default function DashboardPage() {
  const { user } = useAuth()
  const [isLoading, setIsLoading] = useState(true)

  // Check if user is an investor (diaspora-investor role)
  const isInvestor = user?.roles?.includes('diaspora-investor')

  // Simulate loading data
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-8">
            <div className="h-8 bg-muted rounded w-1/3 mb-2"></div>
            <div className="h-4 bg-muted rounded w-1/2"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {Array.from({ length: 4 }).map((_, i) => (
              <LoadingCard key={i} isLoading={true}><div>Loading...</div></LoadingCard>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {Array.from({ length: 4 }).map((_, i) => (
              <LoadingCard key={i} isLoading={true}><div>Loading...</div></LoadingCard>
            ))}
          </div>
        </main>
      </div>
    )
  }

  if (isInvestor) {
    // Investor dashboard data
    // Investor dashboard data
    const userContributions = mockContributions.filter((c) => c.supporterId === user?.id)
    const userMessages = mockMessages.filter((m) => m.fromId === user?.id || m.toId === user?.id)
    const unreadMessages = userMessages.filter((m) => !m.read && m.toId === user?.id).length

    return (
      <DashboardWrapper>
        <InvestorDashboard
          userContributions={userContributions}
          userMessages={userMessages}
          unreadMessages={unreadMessages}
        />
      </DashboardWrapper>
    )
  } else {
    // Seller/Entrepreneur dashboard data
    const userRealEstate = mockRealEstate.filter((l) => l.sellerId === user?.id)
    const userCars = mockCars.filter((l) => l.sellerId === user?.id)
    const userLuxuryGoods = mockLuxuryGoods.filter((l) => l.sellerId === user?.id)
    const userJobs = mockJobs.filter((l) => l.posterId === user?.id)
    const userMessages = mockMessages.filter((m) => m.fromId === user?.id || m.toId === user?.id)
    const unreadMessages = userMessages.filter((m) => !m.read && m.toId === user?.id).length

    return (
      <DashboardWrapper>
        <SellerDashboard
          userRealEstate={userRealEstate}
          userCars={userCars}
          userLuxuryGoods={userLuxuryGoods}
          userJobs={userJobs}
          userMessages={userMessages}
          unreadMessages={unreadMessages}
        />
      </DashboardWrapper>
    )
  }
}
