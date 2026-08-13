/**
 * Export Wave 0 waitlist from Neon Postgres for on-chain allowlist.
 *
 *   pnpm waitlist:export
 *   pnpm waitlist:export -- --csv
 *   pnpm waitlist:export -- --add-cmd
 *
 * Requires DATABASE_URL (same Neon DB as the site).
 */
import { config } from 'dotenv'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { neon } from '@neondatabase/serverless'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, '..')
config({ path: path.join(root, '.env') })
config({ path: path.join(root, '.env.local'), override: true })

const args = process.argv.slice(2)
const asCsv = args.includes('--csv')
const asAddCmd = args.includes('--add-cmd')

const network =
  (process.env.DEPLOY_NETWORK || process.env.NEXT_PUBLIC_CHAIN_ENV || 'testnet').toLowerCase() ===
  'mainnet'
    ? 'mainnet'
    : 'testnet'

const url = process.env.DATABASE_URL
if (!url) {
  console.error('Set DATABASE_URL in .env (Neon Postgres).')
  process.exit(1)
}

const sql = neon(url)
const rows = await sql`
  SELECT address, joined_at
  FROM wave0_waitlist
  WHERE network = ${network}
  ORDER BY joined_at ASC
`

const addresses = [...new Set(rows.map((r) => String(r.address).toLowerCase()))]

console.error(`network=${network} count=${addresses.length} source=postgres`)

if (addresses.length === 0) {
  console.error('Waitlist empty.')
  process.exit(0)
}

if (asAddCmd) {
  const chunk = 40
  for (let i = 0; i < addresses.length; i += chunk) {
    const part = addresses.slice(i, i + chunk).join(',')
    console.log(`pnpm contracts:allowlist -- --add=${part}`)
  }
} else if (asCsv) {
  console.log('address,joinedAt')
  for (const r of rows) {
    console.log(`${r.address},${r.joined_at?.toISOString?.() || r.joined_at || ''}`)
  }
} else {
  console.log(addresses.join(','))
}
