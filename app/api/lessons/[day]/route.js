const { LESSONS } = require('@/lib/curriculum')

// In-memory progress
const progress = new Map()

export async function GET(request, { params }) {
  const { day } = await params
  const lesson = LESSONS.find(l => l.day === Number(day))

  if (!lesson) {
    return Response.json({ success: false, error: 'Lesson not found' }, { status: 404 })
  }

  return Response.json({
    success: true,
    data: {
      lesson,
      progress: progress.get(Number(day)) || null,
    },
  })
}

export async function POST(request, { params }) {
  try {
    const { day } = await params
    const body = await request.json()
    const { completed, practiceDone, reflection } = body
    const dayNum = Number(day)

    const existing = progress.get(dayNum) || {}
    progress.set(dayNum, {
      day: dayNum,
      completed: completed !== undefined ? Number(completed) : existing.completed || 0,
      practiceDone: practiceDone !== undefined ? Number(practiceDone) : existing.practiceDone || 0,
      reflection: reflection !== undefined ? reflection : existing.reflection || null,
    })

    return Response.json({ success: true })
  } catch {
    return Response.json({ success: false, error: 'Invalid request' }, { status: 400 })
  }
}
