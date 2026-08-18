/**
 * Attest house provenance on-chain using dossier contentHash.
 *
 * Usage:
 *   pnpm contracts:attest-house              # all dossiers
 *   pnpm contracts:attest-house -- --house=nyan
 */
import fs from 'node:fs'
import path from 'node:path'
import {
  getClients,
  getRelicAddress,
  houseIdBytes,
  loadArtifact,
  requireBalance,
  root,
} from './lib/deploy-utils.mjs'

const args = process.argv.slice(2)
const one = args.find((a) => a.startsWith('--house='))?.split('=')[1]
const dir = path.join(root, 'data/houses')

const files = fs.readdirSync(dir).filter((f) => f.endsWith('.json'))
const targets = one ? files.filter((f) => f === `${one}.json`) : files
if (targets.length === 0) {
  console.error(one ? `Unknown house dossier: ${one}` : 'No house dossiers found')
  process.exit(1)
}

const { account, publicClient, walletClient, network, chain } = getClients()
await requireBalance(publicClient, account.address, network)
const relic = getRelicAddress()
const artifact = loadArtifact()

console.log(`attest house(s) on ${network} → ${relic}`)

for (const file of targets) {
  const full = path.join(dir, file)
  const dossier = JSON.parse(fs.readFileSync(full, 'utf8'))
  const id = dossier.id
  const hash = dossier.contentHash

  if (!id || typeof id !== 'string') {
    console.error(`${file}: missing id`)
    process.exit(1)
  }
  if (!/^0x[0-9a-fA-F]{64}$/.test(hash || '')) {
    console.error(`${file}: invalid contentHash; run pnpm provenance:hash first`)
    process.exit(1)
  }

  console.log(`attestHouse ${id} ${hash}`)
  const tx = await walletClient.writeContract({
    address: relic,
    abi: artifact.abi,
    functionName: 'attestHouse',
    args: [houseIdBytes(id), hash],
  })
  const receipt = await publicClient.waitForTransactionReceipt({ hash: tx })
  if (receipt.status !== 'success') {
    console.error(`reverted tx ${tx}`)
    process.exit(1)
  }
  console.log(`  tx ${tx}`)
  console.log(`  explorer ${chain.blockExplorers.default.url}/tx/${tx}`)

  dossier.ronteStatus = 'attested'
  dossier.attestedAt = new Date().toISOString()
  dossier.attestTx = tx
  fs.writeFileSync(full, `${JSON.stringify(dossier, null, 2)}\n`, 'utf8')
}

console.log('Done.')
