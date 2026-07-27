const { db } = require('@/lib/db')
const { randomBytes } = require('crypto')

export async function POST(request) {
  try {
    const body = await request.json()
    const { ownerName } = body

    if (!ownerName || ownerName.trim().length < 2) {
      return Response.json({ success: false, error: 'Name required' }, { status: 400 })
    }

    // Generate a readable share code (6 chars, uppercase + digits)
    const code = randomBytes(4).toString('base64')
      .replace(/\+/g, '').replace(/\//g, '').replace(/=/g, '')
      .toUpperCase()
      .slice(0, 6)

    // Get progress summary
    const completedDays = db.prepare('SELECT day FROM progress WHERE completed = 1 ORDER BY day').all()
    const lessons = db.prepare('SELECT * FROM lessons ORDER BY day').all()
    const reflections = db.prepare('SELECT day, reflection FROM progress WHERE reflection IS NOT NULL AND reflection != ""').all()

    db.prepare(`
      INSERT INTO share_codes (id, code, owner_name, created_at)
      VALUES (?, ?, ?, datetime('now'))
    `).run(`share-${code}`, code, ownerName.trim())

    return Response.json({
      success: true,
      data: {
        code,
        ownerName: ownerName.trim(),
        completedDays: completedDays.map(r => r.day),
        totalLessons: lessons.length,
        reflections: reflections.reduce((acc, r) => { acc[r.day] = r.reflection; return acc }, {}),
      }
    })
  } catch (error) {
    console.error('[SHARE POST]', error)
    return Response.json({ success: false, error: 'Failed to create share code' }, { status: 500 })
  }
}

export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const code = searchParams.get('code')

  if (!code) {
    return Response.json({ success: false, error: 'code required' }, { status: 400 })
  }

  const record = db.prepare('SELECT * FROM share_codes WHERE code = ?').get(code)
  if (!record) {
    return Response.json({ success: false, error: 'Share code not found' }, { status: 404 })
  }

  const completedDays = db.prepare('SELECT day FROM progress WHERE completed = 1 ORDER BY day').all()
  const reflections = db.prepare('SELECT day, reflection FROM progress WHERE reflection IS NOT NULL AND reflection != ""').all()
  const lessons = db.prepare('SELECT * FROM lessons ORDER BY day').all()

  return Response.json({
    success: true,
    data: {
      ownerName: record.owner_name,
      code: record.code,
      completedDays: completedDays.map(r => r.day),
      totalLessons: lessons.length,
      reflections: reflections.reduce((acc, r) => { acc[r.day] = r.reflection; return acc }, {}),
    }
  })
}
