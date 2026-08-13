/**
 * Open mint for one house or all seeded houses.
 * Usage:
 *   pnpm contracts:open-mint
 *   pnpm contracts:open-mint -- --house=nyan
 *   pnpm contracts:open-mint -- --house=nyan --close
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
const houseArg = args.find((a) => a.startsWith('--house='))?.split('=')[1]
const close = args.includes('--close')
const mintOpen = !close

const { account, publicClient, walletClient, network, chain } = getClients()
await requireBalance(publicClient, account.address, network)

const relic = getRelicAddress()
const artifact = loadArtifact()
const seed = loadHouseSeed()
const targets = houseArg ? seed.filter((h) => h.id === houseArg) : seed

if (targets.length === 0) {
  console.error(`Unknown house id: ${houseArg}`)
  console.error(`Known: ${seed.map((h) => h.id).join(', ')}`)
  process.exit(1)
}

console.log(`${mintOpen ? 'OPEN' : 'CLOSE'} mint on ${network} → ${relic}`)

for (const h of targets) {
  // read current caps from seed (admin can pass overrides later)
  const id = houseIdBytes(h.id)
  console.log(`upsertHouse ${h.id} mintOpen=${mintOpen}`)
  const hash = await walletClient.writeContract({
    address: relic,
    abi: artifact.abi,
    functionName: 'upsertHouse',
    args: [id, true, mintOpen, h.supplyCap, h.maxPerWallet],
  })
  await publicClient.waitForTransactionReceipt({ hash })
  console.log(`  tx ${hash}`)
  console.log(`  explorer ${chain.blockExplorers.default.url}/tx/${hash}`)
}

console.log('Done.')
