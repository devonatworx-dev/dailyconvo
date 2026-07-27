const { shares, generateCode } = require('@/lib/api-store')

export async function POST(request) {
  try {
    const body = await request.json()
    const { ownerName } = body

    if (!ownerName) {
      return Response.json({ success: false, error: 'ownerName required' }, { status: 400 })
    }

    const code = generateCode()
    shares.set(code, {
      code,
      ownerName,
      createdAt: new Date().toISOString(),
    })

    return Response.json({ success: true, data: { code } })
  } catch {
    return Response.json({ success: false, error: 'Invalid request' }, { status: 400 })
  }
}

export async function GET(request) {
  const url = new URL(request.url)
  const code = url.searchParams.get('code')?.toUpperCase()

  if (!code) {
    return Response.json({ success: false, error: 'code required' }, { status: 400 })
  }

  const share = shares.get(code)

  if (!share) {
    return Response.json({ success: false, error: 'Share not found' }, { status: 404 })
  }

  return Response.json({
    success: true,
    data: {
      ownerName: share.ownerName,
      code: share.code,
      completedDays: [],
      totalLessons: 30,
      reflections: {},
    },
  })
}
