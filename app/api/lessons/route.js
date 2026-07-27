const { db } = require('@/lib/db')

export async function GET() {
  try {
    const lessons = db.prepare('SELECT * FROM lessons ORDER BY day ASC').all()
    const progressRows = db.prepare('SELECT * FROM progress').all()
    const progress = {}
    for (const p of progressRows) {
      progress[p.day] = p
    }
    return Response.json({ success: true, data: { lessons, progress } })
  } catch (error) {
    console.error('[LESSONS GET]', error)
    return Response.json({ success: false, error: 'Failed to fetch lessons' }, { status: 500 })
  }
}
