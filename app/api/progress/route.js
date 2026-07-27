const { LESSONS } = require('@/lib/curriculum')

// In-memory progress store
const progress = new Map()

export async function POST(request) {
  try {
    const body = await request.json()
    const { day, completed, practiceDone, reflection } = body

    if (!day) {
      return Response.json({ success: false, error: 'day is required' }, { status: 400 })
    }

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
