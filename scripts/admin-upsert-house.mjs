/**
 * Add or update one house (keyed, mint closed by default).
 * Usage:
 *   pnpm contracts:upsert-house -- --id=nyan --cap=100 --max=1
 *   pnpm contracts:upsert-house -- --id=nyan --open
 *   pnpm contracts:upsert-house -- --id=nyan --attest
 */
import fs from 'node:fs'
import path from 'node:path'
import {
  getClients,
  getRelicAddress,
  houseIdBytes,
  loadArtifact,
  loadHouseSeed,
  requireBalance,
  root,
} from './lib/deploy-utils.mjs'

const args = process.argv.slice(2)
const id = args.find((a) => a.startsWith('--id='))?.split('=')[1]
const capArg = args.find((a) => a.startsWith('--cap='))?.split('=')[1]
const maxArg = args.find((a) => a.startsWith('--max='))?.split('=')[1]
const open = args.includes('--open')
const attest = args.includes('--attest')

if (!id) {
  console.error(
    'Usage: pnpm contracts:upsert-house -- --id=nyan [--cap=100] [--max=1] [--open] [--attest]',
  )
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

if (attest) {
  const dossierPath = path.join(root, 'data/houses', `${id}.json`)
  if (!fs.existsSync(dossierPath)) {
    console.error(`Missing dossier: ${dossierPath}`)
    process.exit(1)
  }
  const dossier = JSON.parse(fs.readFileSync(dossierPath, 'utf8'))
  const contentHash = String(dossier.contentHash || '')
  if (!/^0x[0-9a-fA-F]{64}$/.test(contentHash)) {
    console.error(`Invalid dossier contentHash for ${id}. Run: pnpm provenance:hash -- --house=${id}`)
    process.exit(1)
  }
  console.log(`attestHouse ${id} ${contentHash}`)
  const attestTx = await walletClient.writeContract({
    address: relic,
    abi: artifact.abi,
    functionName: 'attestHouse',
    args: [houseBytes, contentHash],
  })
  await publicClient.waitForTransactionReceipt({ hash: attestTx })
  console.log(`  tx ${attestTx}`)
  console.log(`  explorer ${chain.blockExplorers.default.url}/tx/${attestTx}`)
}

console.log('Remember: add the house to lib/houses.ts for UI art/name if new.')
