import { promises as fs } from 'fs'
import path from 'path'

const CONTENT_DIR = path.join(process.cwd(), 'content')

export async function readContentJson<T = unknown>(file: string): Promise<T> {
  const p = path.join(CONTENT_DIR, file)
  const data = await fs.readFile(p, 'utf8')
  return JSON.parse(data) as T
}

export async function writeContentJson(file: string, data: unknown): Promise<void> {
  const p = path.join(CONTENT_DIR, file)
  const json = JSON.stringify(data, null, 2)
  await fs.writeFile(p, json, 'utf8')
}

export function validateToken(tokenHeader?: string | null): boolean {
  const token = (tokenHeader || '').replace('Bearer ', '').trim()
  const expected = process.env.SETTER_TOKEN || 'dev-token'
  return Boolean(token) && token === expected
}


