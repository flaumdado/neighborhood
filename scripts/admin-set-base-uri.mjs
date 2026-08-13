/**
 * Point tokenURI at the metadata API (MetaMask / marketplaces).
 * Usage:
 *   pnpm contracts:set-base-uri
 *   pnpm contracts:set-base-uri -- --uri=https://www.neighborhood.cards/api/relic/
 */
import { config } from 'dotenv'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  getClients,
  getRelicAddress,
  loadArtifact,
  requireBalance,
} from './lib/deploy-utils.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
config({ path: path.join(__dirname, '..', '.env') })
config({ path: path.join(__dirname, '..', '.env.local'), override: true })

const args = process.argv.slice(2)
const uriArg = args.find((a) => a.startsWith('--uri='))?.slice(6)
const site = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.neighborhood.cards').replace(
  /\/$/,
  '',
)
const baseURI = uriArg || `${site}/api/relic/`

const { account, publicClient, walletClient, network, chain } = getClients()
await requireBalance(publicClient, account.address, network)
const relic = getRelicAddress()
const artifact = loadArtifact()

console.log(`setBaseURI on ${network} → ${relic}`)
console.log(`  ${baseURI}`)

const hash = await walletClient.writeContract({
  address: relic,
  abi: artifact.abi,
  functionName: 'setBaseURI',
  args: [baseURI],
})
await publicClient.waitForTransactionReceipt({ hash })
console.log(`  tx ${hash}`)
console.log(`  explorer ${chain.blockExplorers.default.url}/tx/${hash}`)
console.log('Deploy the site so GET {baseURI}{tokenId} returns JSON + image URL.')
