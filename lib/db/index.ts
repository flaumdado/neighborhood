import { neon } from '@neondatabase/serverless'
import { drizzle } from 'drizzle-orm/neon-http'
import * as schema from './schema'

/**
 * Server-only DB client. Requires DATABASE_URL (Neon Postgres — same stack as GhostYield).
 * Do not import from client components.
 */
export function getDb() {
  const url = process.env.DATABASE_URL
  if (!url) {
    throw new Error('DATABASE_URL is not set. Add it to .env (see .env.example).')
  }
  const sql = neon(url)
  return drizzle(sql, { schema })
}

export * from './schema'
