/**
 * One-shot: Neon Wave 0 waitlist → on-chain RelicNFT allowlist.
 *
 *   pnpm waitlist:sync
 *
 * Requires DATABASE_URL + DEPLOYER_PRIVATE_KEY + NEXT_PUBLIC_RELIC_NFT_ADDRESS
 */
import { config } from 'dotenv'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { neon } from '@neondatabase/serverless'
import { getAddress, isAddress } from 'viem'
import {
  getClients,
  getRelicAddress,
  loadArtifact,
  requireBalance,
} from './lib/deploy-utils.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, '..')
config({ path: path.join(root, '.env') })
config({ path: path.join(root, '.env.local'), override: true })

const network =
  (process.env.DEPLOY_NETWORK || process.env.NEXT_PUBLIC_CHAIN_ENV || 'testnet').toLowerCase() ===
  'mainnet'
    ? 'mainnet'
    : 'testnet'

const url = process.env.DATABASE_URL
if (!url) {
  console.error('[sync] Set DATABASE_URL in .env')
  process.exit(1)
}

console.log(`[sync] reading waitlist network=${network}`)
const sql = neon(url)
const rows = await sql`
  SELECT address FROM wave0_waitlist
  WHERE network = ${network}
  ORDER BY joined_at ASC
`

const addresses = [
  ...new Set(
    rows
      .map((r) => String(r.address).trim())
      .filter((a) => isAddress(a))
      .map((a) => getAddress(a)),
  ),
]

if (addresses.length === 0) {
  console.error('[sync] Waitlist empty — nothing to push on-chain.')
  process.exit(0)
}

console.log(`[sync] ${addresses.length} wallet(s) from Neon`)

const { account, publicClient, walletClient } = getClients()
await requireBalance(publicClient, account.address, network)
const relic = getRelicAddress()
const artifact = loadArtifact()
console.log(`[sync] relic=${relic} deployer=${account.address}`)

const chunkSize = 40
for (let i = 0; i < addresses.length; i += chunkSize) {
  const chunk = addresses.slice(i, i + chunkSize)
  console.log(`[sync] setAllowlistBatch ${i + 1}–${i + chunk.length}`)
  const hash = await walletClient.writeContract({
    address: relic,
    abi: artifact.abi,
    functionName: 'setAllowlistBatch',
    args: [chunk, true],
  })
  console.log(`[sync] tx ${hash}`)
  const receipt = await publicClient.waitForTransactionReceipt({ hash })
  if (receipt.status !== 'success') {
    console.error('[sync] TX REVERTED')
    process.exit(1)
  }
  console.log(`[sync] confirmed block ${receipt.blockNumber}`)
}

console.log('[sync] Done. Users refresh /inventory → "Can claim" when mint is open.')
console.log('[sync] Open houses with: pnpm contracts:open-mint')
