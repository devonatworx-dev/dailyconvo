const { LESSONS, shares } = require('@/lib/api-store')

// In-memory progress — keyed by day. Note: resets on cold start.
const progress = new Map()

function getProgress() {
  const result = {}
  for (const [day, p] of progress.entries()) {
    result[day] = p
  }
  return result
}

export async function GET() {
  return Response.json({
    success: true,
    data: {
      lessons: LESSONS,
      progress: getProgress(),
    },
  })
}

export async function POST(request) {
  try {
    const body = await request.json()
    const { day, completed, practiceDone, reflection } = body

    if (!day) {
      return Response.json({ success: false, error: 'day is required' }, { status: 400 })
    }

    const existing = progress.get(day) || {}
    progress.set(day, {
      day: Number(day),
      completed: completed !== undefined ? Number(completed) : existing.completed || 0,
      practiceDone: practiceDone !== undefined ? Number(practiceDone) : existing.practiceDone || 0,
      reflection: reflection !== undefined ? reflection : existing.reflection || null,
    })

    return Response.json({ success: true })
  } catch {
    return Response.json({ success: false, error: 'Invalid request' }, { status: 400 })
  }
}
