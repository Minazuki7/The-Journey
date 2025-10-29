import { NextResponse } from 'next/server'
import { validateToken, writeContentJson } from '@/utils/setter'

export async function POST(request: Request) {
  const { searchParams } = new URL(request.url)
  const file = searchParams.get('file')
  if (!file) return NextResponse.json({ error: 'file is required' }, { status: 400 })

  const authHeader = request.headers.get('authorization')
  if (!validateToken(authHeader)) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })

  try {
    const body = await request.json()
    await writeContentJson(file, body)
    return NextResponse.json({ ok: true })
  } catch (e) {
    return NextResponse.json({ error: 'invalid json' }, { status: 400 })
  }
}


