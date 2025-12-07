"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sprout, Users, Target, TrendingUp } from "@/components/icons"
import { InvestmentModal } from "@/components/investment-modal"
import { AIAnalysisPanel } from "@/components/ai/ai-analysis-panel"

const agricultureProjects = [
  {
    id: "agri-1",
    title: "Auto Smart Irrigation & Energy Solutions",
    entrepreneur: "Osman Yaah",
    location: "Freetown",
    fundingGoal: 40000,
    fundingRaised: 35000,
    description: "Winner of President Bio Innovation Award. Smart irrigation systems and solar energy solutions for farmers, reducing water waste by 60% and increasing crop yields.",
    category: "AgriTech & Solar",
    impact: "500 farmers supported",
    images: ["/professional-kitchen-range.jpg"],
    status: "active",
    milestones: [
      {
        id: "milestone-1",
        title: "Smart Irrigation Prototypes",
        description: "Develop and test 50 smart irrigation systems with solar integration",
        amount: 15000,
        jobTarget: 0,
        verification: ["prototype-photos", "performance-data", "farmer-testing"],
        status: "completed"
      },
      {
        id: "milestone-2",
        title: "Installation & Training Network",
        description: "Install systems for 200 farmers and train 20 technicians",
        amount: 15000,
        jobTarget: 20,
        verification: ["installation-photos", "farmer-certificates", "gps-locations", "yield-data"],
        status: "in_progress"
      },
      {
        id: "milestone-3",
        title: "50 AgriTech Jobs Created",
        description: "Establish sustainable business employing technicians and sales staff",
        amount: 10000,
        jobTarget: 50,
        verification: ["employment-records", "service-reports", "revenue-invoices", "farmer-satisfaction"],
        status: "pending"
      }
    ],
    smartContract: "0x6e9c2f8a4d1b7e5c3f9a2d8b6e1c4f7a9d3b5e2"
  },
  {
    id: "agri-2",
    title: "Sierra Leone Farmers Marketplace",
    entrepreneur: "Emmanuel Lahai",
    location: "Bo District",
    fundingGoal: 55000,
    fundingRaised: 28000,
    description: "Digital marketplace connecting local farmers directly with buyers, eliminating middlemen and increasing farmer profits by 40%. Mobile app with real-time pricing.",
    category: "Digital Marketplace",
    impact: "2,000 farmers connected",
    images: ["/large-oled-television.jpg"],
    status: "active",
    milestones: [
      {
        id: "milestone-1",
        title: "Marketplace Platform Development",
        description: "Build mobile app and web platform for farmer-buyer connections",
        amount: 20000,
        jobTarget: 0,
        verification: ["app-demo", "user-testing", "security-audit"],
        status: "completed"
      },
      {
        id: "milestone-2",
        title: "Farmer Onboarding & Training",
        description: "Register 1,000 farmers and provide marketplace training",
        amount: 20000,
        jobTarget: 15,
        verification: ["farmer-profiles", "training-photos", "app-usage-data", "gps-registrations"],
        status: "in_progress"
      },
      {
        id: "milestone-3",
        title: "35 Marketplace Jobs Created",
        description: "Create sustainable platform employing customer service and logistics staff",
        amount: 15000,
        jobTarget: 35,
        verification: ["employment-records", "transaction-reports", "farmer-feedback", "revenue-tracking"],
        status: "pending"
      }
    ],
    smartContract: "0x2b8f5c9a1d4e7f3b6a9c2e5d8f1b4c7a9e3f6d2"
  },
  {
    id: "agri-3",
    title: "Climate-Smart Agriculture Initiative",
    entrepreneur: "African Youth Movement",
    location: "Multiple Districts",
    fundingGoal: 75000,
    fundingRaised: 42000,
    description: "Sustainable farming training and equipment distribution for youth farmers. Focus on drought-resistant crops, organic farming, and climate adaptation techniques.",
    category: "Sustainable Farming",
    impact: "25 youth cooperatives",
    images: ["/murano-glass-chandelier.jpg"],
    status: "active",
    milestones: [
      {
        id: "milestone-1",
        title: "Training Program Development",
        description: "Create climate-smart agriculture curriculum and training materials",
        amount: 25000,
        jobTarget: 0,
        verification: ["curriculum-samples", "expert-validation", "pilot-training"],
        status: "completed"
      },
      {
        id: "milestone-2",
        title: "Youth Cooperative Formation",
        description: "Establish 25 youth farming cooperatives with equipment distribution",
        amount: 25000,
        jobTarget: 75,
        verification: ["cooperative-registrations", "equipment-delivery", "training-photos", "gps-farms"],
        status: "in_progress"
      },
      {
        id: "milestone-3",
        title: "100 Agricultural Jobs Created",
        description: "Achieve sustainable youth employment in climate-smart agriculture",
        amount: 25000,
        jobTarget: 100,
        verification: ["employment-contracts", "production-reports", "sales-records", "impact-assessments"],
        status: "pending"
      }
    ],
    smartContract: "0x8c3f6a9d2e5b7c1f4a8e9d3b6f2c5a7e1d9b4f3"
  },
  {
    id: "agri-4",
    title: "AgriFinance Mobile App",
    entrepreneur: "Mariama Koroma",
    location: "Makeni",
    fundingGoal: 35000,
    fundingRaised: 19000,
    description: "Fintech solution providing microloans and savings accounts for smallholder farmers. Uses AI to assess credit risk and weather data for loan decisions.",
    category: "Agricultural Finance",
    impact: "1,500 farmers financed",
    images: ["/italian-leather-sofa.jpg"],
    status: "active",
    milestones: [
      {
        id: "milestone-1",
        title: "Fintech Platform Development",
        description: "Build AI-powered lending platform with weather data integration",
        amount: 12000,
        jobTarget: 0,
        verification: ["app-demo", "ai-algorithm-testing", "security-compliance"],
        status: "completed"
      },
      {
        id: "milestone-2",
        title: "Farmer Financial Inclusion",
        description: "Onboard 500 farmers with verified loan applications and repayments",
        amount: 12000,
        jobTarget: 8,
        verification: ["farmer-profiles", "loan-documents", "repayment-records", "gps-verification"],
        status: "in_progress"
      },
      {
        id: "milestone-3",
        title: "20 Fintech Jobs Created",
        description: "Establish sustainable microfinance business employing loan officers and analysts",
        amount: 11000,
        jobTarget: 20,
        verification: ["employment-records", "loan-portfolio", "farmer-success-stories", "financial-reports"],
        status: "pending"
      }
    ],
    smartContract: "0xf4a7c2e9d5b8f1a3c6e9b2d7f4a1c8e5b9f3d6a"
  }
]

export default function AgriculturePage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sprout className="h-8 w-8 text-accent" />
            <h1 className="text-4xl font-bold tracking-tight">Agriculture & Technology Investments</h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Invest in innovative agricultural solutions and technology that modernize Sierra Leone's farming sector and create sustainable livelihoods for youth entrepreneurs.
          </p>
          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800 max-w-2xl mx-auto">
            <p className="text-sm text-blue-700 dark:text-blue-300 text-center">
              💎 <strong>All investments made in USDC</strong> - Fully reserved & audited stablecoin • Transaction costs &lt;$0.01 • Settles in &lt;2 seconds
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {agricultureProjects.map((project) => (
            <Card key={project.id} className="group hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg mb-2">{project.title}</CardTitle>
                    <p className="text-sm text-muted-foreground">by {project.entrepreneur}</p>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {project.category}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-sm leading-relaxed">{project.description}</p>

                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span>{project.impact}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Target className="h-4 w-4 text-muted-foreground" />
                      <span>{project.location}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Funding Progress</span>
                      <span>{project.fundingRaised.toLocaleString()} / {project.fundingGoal.toLocaleString()} USDC</span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                      <div
                        className="bg-accent h-2 rounded-full transition-all duration-300"
                        style={{ width: `${(project.fundingRaised / project.fundingGoal) * 100}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>{Math.round((project.fundingRaised / project.fundingGoal) * 100)}% funded</span>
                      <span>{(project.fundingGoal - project.fundingRaised).toLocaleString()} USDC needed</span>
                    </div>
                  </div>

                  {/* Milestone Progress */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold mb-2">Milestone Progress</h4>
                    <div className="space-y-2">
                      {project.milestones?.map((milestone, index) => (
                        <div key={milestone.id} className="flex items-center justify-between text-xs">
                          <span className="flex-1">{index + 1}. {milestone.title}</span>
                          <div className="flex items-center gap-2">
                            <span className={`px-2 py-1 rounded text-xs ${milestone.status === 'completed' ? 'bg-green-100 text-green-800' :
                              milestone.status === 'in_progress' ? 'bg-blue-100 text-blue-800' :
                                'bg-gray-100 text-gray-800'
                              }`}>
                              {milestone.status.replace('_', ' ')}
                            </span>
                            <span className="font-medium">{milestone.amount} USDC</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Smart Contract Info */}
                  <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                    <p className="text-xs text-blue-700 dark:text-blue-300 mb-1">
                      🔐 <strong>Smart Contract Escrow</strong>
                    </p>
                    <p className="text-xs font-mono text-blue-600 dark:text-blue-400 break-all">
                      {project.smartContract}
                    </p>
                    <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                      Funds released only upon milestone verification
                    </p>
                  </div>

                  <div className="space-y-4">
                    {/* AI Analysis Panel - Protected from image overlays */}
                    <div className="relative isolate bg-background p-4 rounded-lg border-2 border-border">
                      <AIAnalysisPanel
                        opportunity={{
                          ...project,
                          sector: 'agriculture',
                          createdAt: new Date().toISOString(),
                          updatedAt: new Date().toISOString()
                        } as any}
                        onAnalysisComplete={(result) => {
                          console.log('AI Analysis completed:', result)
                        }}
                      />
                    </div>
                    <div className="flex gap-2">
                      <InvestmentModal
                        project={project}
                        onInvest={(amount, message) => {
                          console.log(`Investing ${amount} USDC in ${project.title} via smart contract ${project.smartContract}`)
                          // Here you would integrate with blockchain wallet and smart contract
                        }}
                      />
                      <Button size="sm" variant="outline">
                        View Milestones
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <div className="bg-muted/30 rounded-lg p-8 max-w-2xl mx-auto">
            <TrendingUp className="h-12 w-12 text-accent mx-auto mb-4" />
            <h3 className="text-2xl font-semibold mb-4">Agriculture & Technology Impact</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-accent">4K</div>
                <div className="text-sm text-muted-foreground">Farmers Supported</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent">35%</div>
                <div className="text-sm text-muted-foreground">Yield Increase</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent">192K</div>
                <div className="text-sm text-muted-foreground">USDC Invested</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent">78%</div>
                <div className="text-sm text-muted-foreground">Adoption Rate</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}