"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { 
  Users, 
  DollarSign, 
  TrendingUp, 
  Briefcase, 
  Building, 
  GraduationCap,
  Heart,
  Sprout,
  Cpu,
  Car,
  Phone,
  Factory,
  ShoppingBag,
  HandHelping,
  CreditCard,
  Wrench,
  Truck,
  Hotel,
  Zap,
  Gem
} from "lucide-react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts'
import { publicImpactDashboard, categoryColors } from '@/lib/job-impact-data'
import type { JobCategory } from '@/types'

const categoryIcons: Record<JobCategory, any> = {
  education: GraduationCap,
  health: Heart,
  agriculture: Sprout,
  technology: Cpu,
  real_estate: Building,
  automobile: Car,
  telecommunications: Phone,
  manufacturing: Factory,
  retail: ShoppingBag,
  services: HandHelping,
  finance: CreditCard,
  construction: Wrench,
  transportation: Truck,
  hospitality: Hotel,
  energy: Zap,
  mining: Gem
}

export function RexyyeignImpactDashboard() {
  const [selectedCategory, setSelectedCategory] = useState<JobCategory | null>(null)
  const { stats, featuredProjects, recentActivity } = publicImpactDashboard

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-US').format(num)
  }

  const getCategoryIcon = (category: JobCategory) => {
    const Icon = categoryIcons[category]
    return Icon ? <Icon className="h-5 w-5" /> : <Briefcase className="h-5 w-5" />
  }

  const pieChartData = stats.categoryBreakdown.map(cat => ({
    name: cat.category.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase()),
    value: cat.jobsCreated,
    investment: cat.investmentUSD,
    color: categoryColors[cat.category]
  }))

  const barChartData = stats.categoryBreakdown.map(cat => ({
    category: cat.category.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase()).substring(0, 15),
    jobs: cat.jobsCreated,
    investment: cat.investmentUSD / 1000,
    jobsPer10K: Math.round((cat.jobsCreated / cat.investmentUSD) * 10000)
  }))

  const trendChartData = stats.monthlyTrends.map(trend => ({
    month: new Date(trend.month + '-01').toLocaleDateString('en-US', { month: 'short' }),
    jobs: trend.jobsCreated,
    investment: trend.investmentUSD / 1000
  }))

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">Rexyyeign Impact Dashboard</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Tracking job creation and investment impact across Sierra Leone's key economic sectors
          </p>
          <Badge variant="secondary" className="text-sm">
            Last updated: {new Date(publicImpactDashboard.lastUpdated).toLocaleDateString()}
          </Badge>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="relative overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Jobs Created</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatNumber(stats.totalJobsCreated)}</div>
              <p className="text-xs text-muted-foreground">Across all sectors</p>
            </CardContent>
            <div className="absolute top-0 right-0 h-16 w-16 bg-primary/10 rounded-full -mr-8 -mt-8" />
          </Card>

          <Card className="relative overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Investment</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(stats.totalInvestmentUSD)}</div>
              <p className="text-xs text-muted-foreground">Total funds raised</p>
            </CardContent>
            <div className="absolute top-0 right-0 h-16 w-16 bg-green-500/10 rounded-full -mr-8 -mt-8" />
          </Card>

          <Card className="relative overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Jobs per $10K</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.jobsPer10KInvestment}</div>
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
              <div className="text-2xl font-bold">{stats.demographics.youthEmployment.percentage}%</div>
              <p className="text-xs text-muted-foreground">{formatNumber(stats.demographics.youthEmployment.total)} youth jobs</p>
            </CardContent>
            <div className="absolute top-0 right-0 h-16 w-16 bg-purple-500/10 rounded-full -mr-8 -mt-8" />
          </Card>
        </div>

        {/* Main Dashboard Content */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="categories">Categories</TabsTrigger>
            <TabsTrigger value="trends">Trends</TabsTrigger>
            <TabsTrigger value="tracking">Tracking</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Jobs by Category Pie Chart */}
              <Card>
                <CardHeader>
                  <CardTitle>Jobs by Category</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={pieChartData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {pieChartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => [`${formatNumber(Number(value))} jobs`, 'Jobs']} />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Featured Projects */}
              <Card>
                <CardHeader>
                  <CardTitle>Featured Projects</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {featuredProjects.map((project) => (
                      <div key={project.id} className="p-4 border rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          {getCategoryIcon(project.category)}
                          <Badge variant="outline" className="capitalize">
                            {project.category.replace('_', ' ')}
                          </Badge>
                        </div>
                        <h3 className="font-semibold mb-2">{project.title}</h3>
                        <div className="space-y-1 text-sm text-muted-foreground">
                          <p>{formatNumber(project.jobsCreated)} jobs created</p>
                          <p>{formatCurrency(project.investmentUSD)} investment</p>
                          <div className="flex items-center gap-2">
                            <span>Impact Score:</span>
                            <Progress value={project.impactScore} className="flex-1" />
                            <span className="font-medium">{project.impactScore}%</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="categories" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {stats.categoryBreakdown.map((category) => (
                <Card key={category.category} className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    {getCategoryIcon(category.category)}
                    <h3 className="font-semibold capitalize">
                      {category.category.replace('_', ' ')}
                    </h3>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Jobs Created:</span>
                      <span className="font-medium">{formatNumber(category.jobsCreated)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Investment:</span>
                      <span className="font-medium">{formatCurrency(category.investmentUSD)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Share:</span>
                      <span className="font-medium">{category.percentage}%</span>
                    </div>
                    <Progress value={category.percentage} className="mt-2" />
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="trends" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Monthly Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={trendChartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="jobs" stroke="#8884d8" strokeWidth={2} />
                    <Line type="monotone" dataKey="investment" stroke="#82ca9d" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Demographics */}
            <Card>
              <CardHeader>
                <CardTitle>Demographics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Youth Employment:</span>
                      <span className="font-bold">{stats.demographics.youthEmployment.percentage}%</span>
                    </div>
                    <Progress value={stats.demographics.youthEmployment.percentage} />
                    <p className="text-sm text-muted-foreground">
                      {formatNumber(stats.demographics.youthEmployment.total)} youth employed
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Female Employment:</span>
                      <span className="font-bold">{stats.demographics.femaleEmployment.percentage}%</span>
                    </div>
                    <Progress value={stats.demographics.femaleEmployment.percentage} />
                    <p className="text-sm text-muted-foreground">
                      {formatNumber(stats.demographics.femaleEmployment.total)} women employed
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Full-time vs Part-time:</span>
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>Full-time:</span>
                        <span>{formatNumber(stats.demographics.fullTimeVsPartTime.fullTime)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Part-time:</span>
                        <span>{formatNumber(stats.demographics.fullTimeVsPartTime.partTime)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="tracking" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Payment Tracking Methods</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {stats.trackingMethods.map((method) => (
                    <div key={method.method} className="p-4 border rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant={method.method === 'on_chain_payroll' ? 'default' : 'secondary'}>
                          {method.method.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                        </Badge>
                        {method.method === 'on_chain_payroll' && (
                          <Badge variant="outline" className="text-green-600">Verified</Badge>
                        )}
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between">
                          <span className="text-sm text-muted-foreground">Projects:</span>
                          <span className="font-medium">{method.count}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-muted-foreground">Share:</span>
                          <span className="font-medium">{method.percentage}%</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-center gap-4 p-3 border rounded-lg">
                      <div className="flex-shrink-0">
                        {getCategoryIcon(activity.category)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant="outline" className="capitalize">
                            {activity.type.replace('_', ' ')}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {new Date(activity.timestamp).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-sm">{activity.message}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
