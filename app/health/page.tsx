"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Users, Target, TrendingUp } from "@/components/icons"
import { InvestmentModal } from "@/components/investment-modal"

const healthProjects = [
  {
    id: "health-1",
    title: "TeleHealth Sierra Leone",
    entrepreneur: "Dr. Aminata Koroma",
    location: "Freetown",
    fundingGoal: 45000,
    fundingRaised: 28000,
    description: "Mobile telemedicine platform connecting rural patients with doctors via video calls and AI diagnostics. Serving 50+ communities with limited healthcare access.",
    category: "Telemedicine",
    impact: "10,000 consultations monthly",
    images: ["/professional-kitchen-range.jpg"],
    status: "active",
    milestones: [
      {
        id: "milestone-1",
        title: "Platform Development",
        description: "Build telemedicine app with AI diagnostics and secure video calling",
        amount: 15000,
        jobTarget: 0,
        verification: ["app-demo", "security-audit", "user-testing"],
        status: "completed"
      },
      {
        id: "milestone-2",
        title: "Healthcare Worker Network",
        description: "Recruit and train 50 healthcare workers for telemedicine services",
        amount: 15000,
        jobTarget: 50,
        verification: ["certificates", "employment-contracts", "gps-service-areas"],
        status: "in_progress"
      },
      {
        id: "milestone-3",
        title: "10,000 Consultations Delivered",
        description: "Achieve monthly consultation target with verified patient outcomes",
        amount: 15000,
        jobTarget: 50,
        verification: ["consultation-logs", "patient-feedback", "health-outcomes", "revenue-reports"],
        status: "pending"
      }
    ],
    smartContract: "0x3f7a9c2e5d8b1f4a6c9e2d5b8f1a4c7e9d3b6f2"
  },
  {
    id: "health-2",
    title: "Mobile Health Clinics Network",
    entrepreneur: "Ibrahim Bangura",
    location: "Bo District",
    fundingGoal: 60000,
    fundingRaised: 35000,
    description: "Solar-powered mobile clinics providing maternal care, vaccinations, and basic healthcare services to remote villages across Southern Province.",
    category: "Mobile Healthcare",
    impact: "15 villages served weekly",
    images: ["/large-oled-television.jpg"],
    status: "active",
    milestones: [
      {
        id: "milestone-1",
        title: "Mobile Clinic Construction",
        description: "Build 5 solar-powered mobile clinics with medical equipment",
        amount: 20000,
        jobTarget: 0,
        verification: ["clinic-photos", "equipment-inventory", "solar-system-testing"],
        status: "completed"
      },
      {
        id: "milestone-2",
        title: "Healthcare Staff Recruitment",
        description: "Hire and train 25 healthcare professionals for mobile clinics",
        amount: 20000,
        jobTarget: 25,
        verification: ["medical-licenses", "training-certificates", "employment-records"],
        status: "in_progress"
      },
      {
        id: "milestone-3",
        title: "50 Healthcare Jobs Created",
        description: "Establish sustainable mobile clinic network serving 50 communities",
        amount: 20000,
        jobTarget: 50,
        verification: ["service-reports", "patient-records", "gps-routes", "vaccination-logs"],
        status: "pending"
      }
    ],
    smartContract: "0x7b2f9a4d6c8e1b5f3a7c9d2e6b8f1a4c5e9d3f7"
  },
  {
    id: "health-3",
    title: "Wellness & Nutrition Center",
    entrepreneur: "Fatmata Sesay",
    location: "Makeni",
    fundingGoal: 35000,
    fundingRaised: 18000,
    description: "Community wellness center offering nutritional counseling, fitness programs, and preventive healthcare education for families and youth.",
    category: "Preventive Care",
    impact: "500 families supported",
    images: ["/murano-glass-chandelier.jpg"],
    status: "active",
    milestones: [
      {
        id: "milestone-1",
        title: "Wellness Center Establishment",
        description: "Build and equip community wellness center with nutrition and fitness facilities",
        amount: 12000,
        jobTarget: 0,
        verification: ["facility-photos", "equipment-receipts", "community-approval"],
        status: "completed"
      },
      {
        id: "milestone-2",
        title: "Wellness Program Launch",
        description: "Launch nutrition counseling and preventive care programs",
        amount: 12000,
        jobTarget: 8,
        verification: ["program-schedules", "participant-photos", "health-assessments"],
        status: "in_progress"
      },
      {
        id: "milestone-3",
        title: "20 Wellness Jobs Created",
        description: "Create sustainable wellness center employing nutritionists and health educators",
        amount: 11000,
        jobTarget: 20,
        verification: ["employment-records", "service-reports", "participant-outcomes", "revenue-tracking"],
        status: "pending"
      }
    ],
    smartContract: "0x1e8c5a9f2d7b3e6c4a8f1d9b5e2c7f3a6d9b4e1"
  },
  {
    id: "health-4",
    title: "Medical Equipment Distribution",
    entrepreneur: "Mohamed Conteh",
    location: "Kono District",
    fundingGoal: 55000,
    fundingRaised: 32000,
    description: "Affordable medical equipment supply chain serving rural clinics with essential diagnostic tools, surgical instruments, and emergency supplies.",
    category: "Medical Supplies",
    impact: "25 clinics equipped",
    images: ["/italian-leather-sofa.jpg"],
    status: "active",
    milestones: [
      {
        id: "milestone-1",
        title: "Supply Chain Infrastructure",
        description: "Establish medical equipment procurement and distribution network",
        amount: 18000,
        jobTarget: 0,
        verification: ["supplier-contracts", "warehouse-photos", "logistics-setup"],
        status: "completed"
      },
      {
        id: "milestone-2",
        title: "Equipment Distribution Network",
        description: "Supply medical equipment to 25 rural clinics",
        amount: 18000,
        jobTarget: 12,
        verification: ["delivery-receipts", "clinic-photos", "equipment-inventory", "gps-deliveries"],
        status: "in_progress"
      },
      {
        id: "milestone-3",
        title: "30 Healthcare Supply Jobs",
        description: "Create sustainable medical supply business employing logistics and technical staff",
        amount: 19000,
        jobTarget: 30,
        verification: ["employment-records", "supply-reports", "revenue-invoices", "clinic-feedback"],
        status: "pending"
      }
    ],
    smartContract: "0x4d8f1a6c9e2b7d5f3a8c1e9b4f6d2a7c5e9b3f1"
  }
]

export default function HealthPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Heart className="h-8 w-8 text-accent" />
            <h1 className="text-4xl font-bold tracking-tight">Health Sector Investments</h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Invest in healthcare innovation and wellness programs that improve access to quality medical services for Sierra Leone's communities.
          </p>
          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800 max-w-2xl mx-auto">
            <p className="text-sm text-blue-700 dark:text-blue-300 text-center">
              💎 <strong>All investments made in USDC</strong> - Fully reserved & audited stablecoin • Transaction costs &lt;$0.01 • Settles in &lt;2 seconds
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {healthProjects.map((project) => (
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
                            <span className={`px-2 py-1 rounded text-xs ${
                              milestone.status === 'completed' ? 'bg-green-100 text-green-800' :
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
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <div className="bg-muted/30 rounded-lg p-8 max-w-2xl mx-auto">
            <TrendingUp className="h-12 w-12 text-accent mx-auto mb-4" />
            <h3 className="text-2xl font-semibold mb-4">Health Sector Impact</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-accent">25K</div>
                <div className="text-sm text-muted-foreground">Patients Served</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent">40</div>
                <div className="text-sm text-muted-foreground">Communities Reached</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent">195K</div>
                <div className="text-sm text-muted-foreground">USDC Invested</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent">92%</div>
                <div className="text-sm text-muted-foreground">Health Access Rate</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}