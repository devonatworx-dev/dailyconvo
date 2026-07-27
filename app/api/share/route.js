import { LESSONS } from '@/lib/curriculum'

// URL-safe base64 encoding helpers
function b64encode(str) {
  return Buffer.from(str).toString('base64')
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '')
}

function b64decode(str) {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/')
  return Buffer.from(padded, 'base64').toString()
}

// Progress is encoded directly in the share code — no server storage needed.
// Code format: base64(JSON.stringify({ ownerName, progress: { [day]: { completed, practiceDone, reflection } } }))
export async function POST(request) {
  try {
    const body = await request.json()
    const { ownerName, progress } = body

    if (!ownerName) {
      return Response.json({ success: false, error: 'ownerName required' }, { status: 400 })
    }

    const shareData = {
      ownerName: ownerName.trim(),
      progress: progress || {},
      createdAt: new Date().toISOString(),
    }

    const encoded = b64encode(JSON.stringify(shareData))
    // Short readable code: first 4 chars of encoded prefix + 2 random chars
    const prefix = encoded.slice(0, 4).toUpperCase()
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
    let suffix = ''
    for (let i = 0; i < 2; i++) suffix += chars[Math.floor(Math.random() * chars.length)]
    const code = prefix + suffix

    return Response.json({ success: true, data: { code, encoded } })
  } catch {
    return Response.json({ success: false, error: 'Invalid request' }, { status: 400 })
  }
}

export async function GET(request) {
  const url = new URL(request.url)
  const code = url.searchParams.get('code')

  if (!code) {
    return Response.json({ success: false, error: 'code required' }, { status: 400 })
  }

  // Also accept the raw encoded data as ?data= param (from share page)
  const dataParam = url.searchParams.get('data')

  if (dataParam) {
    try {
      const shareData = JSON.parse(b64decode(dataParam))
      const completedDays = Object.entries(shareData.progress || {})
        .filter(([, p]) => p && p.completed)
        .map(([day]) => parseInt(day))
        .sort((a, b) => a - b)

      const reflections = {}
      for (const [day, p] of Object.entries(shareData.progress || {})) {
        if (p && p.reflection) reflections[day] = p.reflection
      }

      return Response.json({
        success: true,
        data: {
          ownerName: shareData.ownerName,
          code,
          completedDays,
          totalLessons: 30,
          reflections,
        },
      })
    } catch {
      return Response.json({ success: false, error: 'Invalid share data' }, { status: 400 })
    }
  }

  return Response.json({ success: false, error: 'Share not found' }, { status: 404 })
}
