"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, Users, Target, TrendingUp } from "@/components/icons"
import { InvestmentModal } from "@/components/investment-modal"

const educationProjects = [
  {
    id: "edu-1",
    title: "Kamara Yokie Innovation Centre",
    entrepreneur: "Hawa Yokie",
    location: "Freetown",
    fundingGoal: 50000,
    fundingRaised: 25000,
    description: "Africa's first youth-led innovation centre providing tech skills training to young Sierra Leoneans. Supporting 200+ youth annually with coding, digital literacy, and entrepreneurship programs.",
    category: "EdTech & Skills Training",
    impact: "200 youth trained annually",
    images: ["/professional-kitchen-range.jpg"],
    status: "active",
    milestones: [
      {
        id: "milestone-1",
        title: "Infrastructure Setup",
        description: "Complete renovation of 2,000 sq ft facility with computers, internet, and furniture",
        amount: 15000,
        jobTarget: 0,
        verification: ["photos", "gps", "receipts"],
        status: "completed"
      },
      {
        id: "milestone-2",
        title: "First 50 Youth Trained",
        description: "Complete coding bootcamp for initial cohort with job placement assistance",
        amount: 15000,
        jobTarget: 15,
        verification: ["certificates", "photos", "job-placement"],
        status: "in_progress"
      },
      {
        id: "milestone-3",
        title: "100 Youth Employed",
        description: "Achieve 75% job placement rate for graduates with traceable employment verification",
        amount: 20000,
        jobTarget: 100,
        verification: ["payroll-records", "gps-checkins", "revenue-invoices"],
        status: "pending"
      }
    ],
    smartContract: "0x742d35Cc6634C0532925a3b844Bc454e4438f44e"
  },
  {
    id: "edu-2",
    title: "Portable Digital Learning Hub",
    entrepreneur: "TechEdu Solutions Team",
    location: "Bo District",
    fundingGoal: 30000,
    fundingRaised: 15000,
    description: "Solar-powered mobile classrooms equipped with tablets and educational software, reaching remote communities without electricity or schools.",
    category: "Mobile Education",
    impact: "5,000 students in remote areas",
    images: ["/large-oled-television.jpg"],
    status: "active",
    milestones: [
      {
        id: "milestone-1",
        title: "Mobile Unit Construction",
        description: "Build and equip 3 solar-powered mobile classrooms with 30 tablets each",
        amount: 12000,
        jobTarget: 0,
        verification: ["photos", "gps", "receipts"],
        status: "completed"
      },
      {
        id: "milestone-2",
        title: "Educational Content Development",
        description: "Create localized curriculum and deploy to 10 remote villages",
        amount: 10000,
        jobTarget: 5,
        verification: ["content-samples", "gps-checkins", "student-photos"],
        status: "in_progress"
      },
      {
        id: "milestone-3",
        title: "25 Youth Educators Employed",
        description: "Train and employ local youth as mobile classroom facilitators",
        amount: 8000,
        jobTarget: 25,
        verification: ["employment-contracts", "payroll-records", "gps-routes"],
        status: "pending"
      }
    ],
    smartContract: "0x8f3d2c5a9e1b7f4d6c2a8e5b9f3d7c1a4e6b8f2"
  },
  {
    id: "edu-3",
    title: "Sierra Leone Coding Academy",
    entrepreneur: "Mariama Conteh",
    location: "Freetown",
    fundingGoal: 75000,
    fundingRaised: 35000,
    description: "Comprehensive coding bootcamp training youth in web development, mobile apps, and digital skills for the growing tech industry.",
    category: "Coding Education",
    impact: "150 graduates placed in tech jobs",
    images: ["/murano-glass-chandelier.jpg"],
    status: "active",
    milestones: [
      {
        id: "milestone-1",
        title: "Academy Infrastructure",
        description: "Establish coding academy with computers, software licenses, and classroom setup",
        amount: 25000,
        jobTarget: 0,
        verification: ["facility-photos", "equipment-receipts", "software-licenses"],
        status: "completed"
      },
      {
        id: "milestone-2",
        title: "First Cohort Completion",
        description: "Complete 6-month bootcamp for 50 students with 80% completion rate",
        amount: 25000,
        jobTarget: 10,
        verification: ["certificates", "graduation-photos", "assessment-results"],
        status: "in_progress"
      },
      {
        id: "milestone-3",
        title: "150 Graduates Employed",
        description: "Achieve 90% job placement rate with verified employment contracts",
        amount: 25000,
        jobTarget: 150,
        verification: ["job-contracts", "salary-records", "company-verification", "gps-employment"],
        status: "pending"
      }
    ],
    smartContract: "0x5c8d9e2f1a7b3d6e9c4f8a2b5d7e1c9f3a6b8d4"
  },
  {
    id: "edu-4",
    title: "Rural Teacher Training Network",
    entrepreneur: "Abdul Rahman",
    location: "Kono District",
    fundingGoal: 25000,
    fundingRaised: 12000,
    description: "Professional development program for rural teachers, providing modern teaching methods, digital tools, and continuous education support.",
    category: "Teacher Development",
    impact: "300 teachers trained",
    images: ["/italian-leather-sofa.jpg"],
    status: "active",
    milestones: [
      {
        id: "milestone-1",
        title: "Training Materials & Platform",
        description: "Develop online platform and create training materials for rural teachers",
        amount: 8000,
        jobTarget: 0,
        verification: ["platform-demo", "content-samples", "teacher-feedback"],
        status: "completed"
      },
      {
        id: "milestone-2",
        title: "100 Teachers Certified",
        description: "Complete professional development program for rural teachers",
        amount: 10000,
        jobTarget: 0,
        verification: ["certificates", "assessment-scores", "gps-training-locations"],
        status: "in_progress"
      },
      {
        id: "milestone-3",
        title: "50 Teacher Trainers Employed",
        description: "Create sustainable teacher training network with employed facilitators",
        amount: 7000,
        jobTarget: 50,
        verification: ["employment-records", "training-sessions", "impact-reports"],
        status: "pending"
      }
    ],
    smartContract: "0x9e4f2a8c6d1b7e3f5a9c2d8b4e6f1a7c3d9b5e2"
  }
]

export default function EducationPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <GraduationCap className="h-8 w-8 text-accent" />
            <h1 className="text-4xl font-bold tracking-tight">Education Sector Investments</h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Invest in educational innovation and skill development programs that empower Sierra Leone's youth with knowledge and opportunities for the future.
          </p>
          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800 max-w-2xl mx-auto">
            <p className="text-sm text-blue-700 dark:text-blue-300 text-center">
              💎 <strong>All investments made in USDC</strong> - Fully reserved & audited stablecoin • Transaction costs &lt;$0.01 • Settles in &lt;2 seconds
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {educationProjects.map((project) => (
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
            <h3 className="text-2xl font-semibold mb-4">Education Sector Impact</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-accent">650</div>
                <div className="text-sm text-muted-foreground">Youth Trained</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent">12</div>
                <div className="text-sm text-muted-foreground">Schools Reached</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent">180K</div>
                <div className="text-sm text-muted-foreground">USDC Invested</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent">85%</div>
                <div className="text-sm text-muted-foreground">Employment Rate</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}