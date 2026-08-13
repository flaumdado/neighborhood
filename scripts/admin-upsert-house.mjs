/**
 * Add or update one house (keyed, mint closed by default).
 * Usage:
 *   pnpm contracts:upsert-house -- --id=nyan --cap=100 --max=1
 *   pnpm contracts:upsert-house -- --id=nyan --open
 */
import {
  getClients,
  getRelicAddress,
  houseIdBytes,
  loadArtifact,
  loadHouseSeed,
  requireBalance,
} from './lib/deploy-utils.mjs'

const args = process.argv.slice(2)
const id = args.find((a) => a.startsWith('--id='))?.split('=')[1]
const capArg = args.find((a) => a.startsWith('--cap='))?.split('=')[1]
const maxArg = args.find((a) => a.startsWith('--max='))?.split('=')[1]
const open = args.includes('--open')

if (!id) {
  console.error('Usage: pnpm contracts:upsert-house -- --id=nyan [--cap=100] [--max=1] [--open]')
  process.exit(1)
}

const seed = loadHouseSeed()
const known = seed.find((h) => h.id === id)
const supplyCap = Number(capArg || known?.supplyCap || 100)
const maxPerWallet = Number(maxArg || known?.maxPerWallet || 1)

const { account, publicClient, walletClient, network, chain } = getClients()
await requireBalance(publicClient, account.address, network)
const relic = getRelicAddress()
const artifact = loadArtifact()
const houseBytes = houseIdBytes(id)

console.log(`upsertHouse ${id} on ${network}`)
console.log(`  keyed=true mintOpen=${open} cap=${supplyCap} max=${maxPerWallet}`)

const hash = await walletClient.writeContract({
  address: relic,
  abi: artifact.abi,
  functionName: 'upsertHouse',
  args: [houseBytes, true, open, supplyCap, maxPerWallet],
})
await publicClient.waitForTransactionReceipt({ hash })
console.log(`  tx ${hash}`)
console.log(`  explorer ${chain.blockExplorers.default.url}/tx/${hash}`)
console.log('Remember: add the house to lib/houses.ts for UI art/name if new.')
