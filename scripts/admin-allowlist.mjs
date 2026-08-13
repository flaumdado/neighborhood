/**
 * Add/remove on-chain allowlist addresses.
 *
 * Preferred:
 *   pnpm contracts:allowlist 0xabc 0xdef
 *   pnpm contracts:allowlist --add 0xabc,0xdef
 *
 * Also works:
 *   pnpm contracts:allowlist -- --add=0xabc,0xdef
 */
import { isAddress, getAddress } from 'viem'
import {
  getClients,
  getRelicAddress,
  loadArtifact,
  requireBalance,
} from './lib/deploy-utils.mjs'

const raw = process.argv.slice(2).filter((a) => a !== '--')
console.log('[allowlist] argv:', JSON.stringify(raw))

function collect(flag) {
  const out = []
  for (let i = 0; i < raw.length; i++) {
    const a = raw[i]
    if (a === flag || a === `${flag}`) {
      const next = raw[i + 1]
      if (next && !next.startsWith('--')) {
        out.push(...next.split(','))
        i++
      }
      continue
    }
    if (a.startsWith(`${flag}=`)) {
      out.push(...a.slice(flag.length + 1).split(','))
    }
  }
  return out
}

const fromAdd = [...collect('--add'), ...collect('-a')]
const fromRemove = [...collect('--remove'), ...collect('-r')]
const positionals = raw.filter((a) => !a.startsWith('-') && isAddress(a))

function normalize(list) {
  const set = new Set()
  for (const s of list) {
    const t = String(s).trim()
    if (isAddress(t)) set.add(getAddress(t))
  }
  return [...set]
}

const toAdd = normalize([...fromAdd, ...positionals])
const toRemove = normalize(fromRemove)

if (toAdd.length === 0 && toRemove.length === 0) {
  console.error('')
  console.error('No addresses parsed. Examples:')
  console.error('  pnpm contracts:allowlist 0xYourWallet')
  console.error('  pnpm contracts:allowlist --add 0xaaa,0xbbb')
  console.error('')
  process.exit(1)
}

const { account, publicClient, walletClient, network } = getClients()
await requireBalance(publicClient, account.address, network)
const relic = getRelicAddress()
const artifact = loadArtifact()
console.log(`[allowlist] network=${network}`)
console.log(`[allowlist] relic=${relic}`)
console.log(`[allowlist] deployer=${account.address}`)

async function batch(addresses, allowed) {
  if (addresses.length === 0) return
  console.log(`[allowlist] setAllowlistBatch allowed=${allowed} count=${addresses.length}`)
  console.log(addresses.map((a) => `  - ${a}`).join('\n'))
  const hash = await walletClient.writeContract({
    address: relic,
    abi: artifact.abi,
    functionName: 'setAllowlistBatch',
    args: [addresses, allowed],
  })
  console.log(`[allowlist] tx sent ${hash}`)
  const receipt = await publicClient.waitForTransactionReceipt({ hash })
  if (receipt.status !== 'success') {
    console.error('[allowlist] TX REVERTED')
    process.exit(1)
  }
  console.log(`[allowlist] tx confirmed in block ${receipt.blockNumber}`)
}

await batch(toAdd, true)
await batch(toRemove, false)
console.log('[allowlist] Done. Refresh /inventory — badge should say Can claim.')
