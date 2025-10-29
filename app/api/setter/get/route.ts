import { NextResponse } from 'next/server'
import { readContentJson } from '@/utils/setter'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const file = searchParams.get('file')
  if (!file) return NextResponse.json({ error: 'file is required' }, { status: 400 })

  try {
    const data = await readContentJson(file)
    return NextResponse.json(data)
  } catch (e) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 })
  }
}


