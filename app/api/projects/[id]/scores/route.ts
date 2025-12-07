import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    const scores = await prisma.projectScore.findMany({
      where: { projectId: params.id }
    })

    return NextResponse.json(scores)

  } catch (error) {
    console.error('Error fetching project scores:', error)
    return new NextResponse('Internal Server Error', { status: 500 })
  }
}

export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    const body = await req.json()
    const { scores } = body

    // Delete existing scores
    await prisma.projectScore.deleteMany({
      where: { projectId: params.id }
    })

    // Create new scores
    const createdScores = await prisma.$transaction(
      scores.map((score: any) => 
        prisma.projectScore.create({
          data: {
            projectId: params.id,
            criteriaId: score.criteriaId,
            score: score.score,
            notes: score.notes,
            evaluatedById: session.user.id
          }
        })
      )
    )

    return NextResponse.json(createdScores)

  } catch (error) {
    console.error('Error saving project scores:', error)
    return new NextResponse('Internal Server Error', { status: 500 })
  }
}
