"use client"

import { RexyyeignImpactDashboard } from '@/components/rexyyeign-impact-dashboard'
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Briefcase } from "@/components/icons"
import Link from "next/link"

export default function JobsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Briefcase className="h-8 w-8 text-accent" />
              <div>
                <h1 className="text-2xl font-bold tracking-tight">Jobs & Impact Dashboard</h1>
                <p className="text-sm text-muted-foreground">Track job creation and economic impact across Sierra Leone</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                Live Data
              </Badge>
              <Link href="/public-preview">
                <Button variant="outline" size="sm">
                  Public View
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
      
      {/* Main Dashboard Content */}
      <main>
        <RexyyeignImpactDashboard />
      </main>
    </div>
  )
}

