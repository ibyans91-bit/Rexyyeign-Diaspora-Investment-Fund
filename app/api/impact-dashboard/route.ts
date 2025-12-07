import { NextResponse } from 'next/server'
import { publicImpactDashboard } from '@/lib/job-impact-data'

export async function GET() {
  try {
    return NextResponse.json({
      success: true,
      data: publicImpactDashboard,
      lastUpdated: new Date().toISOString()
    })
  } catch (error) {
    console.error('Error fetching impact dashboard data:', error)
    return NextResponse.json(
      { error: 'Failed to fetch impact dashboard data' },
      { status: 500 }
    )
  }
}
