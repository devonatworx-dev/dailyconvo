const { db } = require('@/lib/db')

export async function GET(request, { params }) {
  const { day } = await params
  const lesson = db.prepare('SELECT * FROM lessons WHERE day = ?').get(day)
  if (!lesson) {
    return Response.json({ success: false, error: 'Lesson not found' }, { status: 404 })
  }
  const progress = db.prepare('SELECT * FROM progress WHERE day = ?').get(day)
  return Response.json({ success: true, data: { lesson, progress } })
}
