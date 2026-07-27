const { db } = require('@/lib/db')

export async function POST(request) {
  try {
    const body = await request.json()
    const { day, completed, practiceDone, reflection } = body

    if (!day) {
      return Response.json({ success: false, error: 'day is required' }, { status: 400 })
    }

    const now = new Date().toISOString()
    const id = `progress-${day}`

    const existing = db.prepare('SELECT * FROM progress WHERE day = ?').get(day)

    if (existing) {
      const updates = []
      const args = [now, id]
      if (completed !== undefined) { updates.push('completed = ?'); args.unshift(completed ? 1 : 0) }
      if (practiceDone !== undefined) { updates.push('practiceDone = ?'); args.unshift(practiceDone ? 1 : 0) }
      if (reflection !== undefined) { updates.push('reflection = ?'); args.push(reflection) }
      if (completed && !existing.completed) { updates.push('completedAt = ?'); args.unshift(now) }
      updates.push('updatedAt = ?')
      args.push(now)

      db.prepare(`UPDATE progress SET ${updates.join(', ')} WHERE id = ?`).run(...args)
    } else {
      db.prepare(`
        INSERT INTO progress (id, day, completed, practiceDone, reflection, completedAt, createdAt, updatedAt)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        id, day,
        completed ? 1 : 0,
        practiceDone ? 1 : 0,
        reflection ?? null,
        completed ? now : null,
        now, now
      )
    }

    const updated = db.prepare('SELECT * FROM progress WHERE day = ?').get(day)
    return Response.json({ success: true, data: updated })
  } catch (error) {
    console.error('[PROGRESS POST]', error)
    return Response.json({ success: false, error: 'Failed to save progress' }, { status: 500 })
  }
}

export async function GET() {
  try {
    const rows = db.prepare('SELECT * FROM progress ORDER BY day ASC').all()
    return Response.json({ success: true, data: rows })
  } catch (error) {
    console.error('[PROGRESS GET]', error)
    return Response.json({ success: false, error: 'Failed to fetch progress' }, { status: 500 })
  }
}
