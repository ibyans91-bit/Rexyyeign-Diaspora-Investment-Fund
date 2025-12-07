import { NextResponse } from 'next/server'
import type { JobCategory, PaymentTrackingMethod } from '@/types'

interface JobTrackingSubmission {
  projectName: string
  category: JobCategory
  totalInvestmentUSD: number
  fullTimeJobsCreated: number
  partTimeJobsCreated: number
  youthJobsCreated: number
  femaleJobsCreated: number
  trackingMethod: PaymentTrackingMethod
  verifiedOnChain: boolean
  monthlyPayroll: string
  employeeCount: string
}

export async function POST(request: Request) {
  try {
    const data: JobTrackingSubmission = await request.json()

    // Validate required fields
    const requiredFields = [
      'projectName', 'category', 'totalInvestmentUSD', 
      'fullTimeJobsCreated', 'partTimeJobsCreated', 
      'youthJobsCreated', 'femaleJobsCreated', 'trackingMethod'
    ]

    for (const field of requiredFields) {
      if (!data[field as keyof JobTrackingSubmission]) {
        return NextResponse.json(
          { error: `Missing required field: ${field}` },
          { status: 400 }
        )
      }
    }

    // Validate data types
    if (isNaN(data.totalInvestmentUSD) || data.totalInvestmentUSD <= 0) {
      return NextResponse.json(
        { error: 'Invalid investment amount' },
        { status: 400 }
      )
    }

    if (data.fullTimeJobsCreated < 0 || data.partTimeJobsCreated < 0 || 
        data.youthJobsCreated < 0 || data.femaleJobsCreated < 0) {
      return NextResponse.json(
        { error: 'Job counts must be non-negative' },
        { status: 400 }
      )
    }

    // In a real implementation, you would:
    // 1. Store the data in your database (Supabase)
    // 2. Process any uploaded files
    // 3. Verify on-chain payments if applicable
    // 4. Update the impact dashboard metrics

    // For now, we'll just simulate a successful submission
    const submissionId = `job-track-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    
    // Calculate jobs per $10K investment
    const totalJobs = data.fullTimeJobsCreated + data.partTimeJobsCreated
    const jobsPer10K = Math.round((totalJobs / data.totalInvestmentUSD) * 10000)

    // Log the submission for debugging
    console.log('Job tracking submission:', {
      id: submissionId,
      ...data,
      totalJobs,
      jobsPer10K,
      submittedAt: new Date().toISOString()
    })

    return NextResponse.json({
      success: true,
      message: 'Job tracking data submitted successfully',
      submissionId,
      metrics: {
        totalJobs,
        jobsPer10K,
        youthEmploymentRate: Math.round((data.youthJobsCreated / totalJobs) * 100),
        femaleEmploymentRate: Math.round((data.femaleJobsCreated / totalJobs) * 100)
      }
    })

  } catch (error) {
    console.error('Error processing job tracking submission:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
