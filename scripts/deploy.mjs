/**
 * Deploy RelicNFT + seed baseline houses (mint CLOSED) + allowlist.
 *
 * Flow: allowlist + houses queued → later `pnpm contracts:open-mint`
 *
 * Env:
 *   DEPLOYER_PRIVATE_KEY=0x...
 *   DEPLOY_NETWORK=testnet|mainnet   (default: NEXT_PUBLIC_CHAIN_ENV or testnet)
 *   ALLOWLIST_ADDRESSES=0x...,0x...
 *   MINT_OPEN_ON_DEPLOY=true         (optional: open mint immediately for quick tests)
 */
import path from 'node:path'
import {
  getClients,
  houseIdBytes,
  loadArtifact,
  loadHouseSeed,
  parseAllowlist,
  patchEnvRelic,
  requireBalance,
  root,
  writeDeployment,
} from './lib/deploy-utils.mjs'

const network = process.env.DEPLOY_NETWORK || undefined
const { chain, account, publicClient, walletClient, network: net } = getClients(network)
const mintOpenOnDeploy = ['1', 'true', 'yes'].includes(
  (process.env.MINT_OPEN_ON_DEPLOY || '').toLowerCase(),
)

await requireBalance(publicClient, account.address, net)

const artifact = loadArtifact()
const houses = loadHouseSeed()

console.log(`network ${net} (${chain.id})`)
console.log(`mintOpen on deploy: ${mintOpenOnDeploy}`)

console.log('deploying RelicNFT...')
const deployHash = await walletClient.deployContract({
  abi: artifact.abi,
  bytecode: artifact.bytecode,
  args: ['Neighborhood Relic', 'NREL', 'https://www.neighborhood.cards/api/relic/'],
})
console.log(`  tx ${deployHash}`)
const receipt = await publicClient.waitForTransactionReceipt({ hash: deployHash })
const relic = receipt.contractAddress
if (!relic) throw new Error('No contract address')
console.log(`  → ${relic}`)

const allow = parseAllowlist(process.env.ALLOWLIST_ADDRESSES, account.address)
console.log('setAllowlistBatch...', allow)
let hash = await walletClient.writeContract({
  address: relic,
  abi: artifact.abi,
  functionName: 'setAllowlistBatch',
  args: [allow, true],
})
await publicClient.waitForTransactionReceipt({ hash })
console.log(`  tx ${hash}`)

for (const h of houses) {
  const id = houseIdBytes(h.id)
  // keyed=true (house exists officially), mintOpen=false until you open Wave 0
  console.log(`upsertHouse ${h.id} keyed=true mintOpen=${mintOpenOnDeploy}`)
  hash = await walletClient.writeContract({
    address: relic,
    abi: artifact.abi,
    functionName: 'upsertHouse',
    args: [id, true, mintOpenOnDeploy, h.supplyCap, h.maxPerWallet],
  })
  await publicClient.waitForTransactionReceipt({ hash })
  console.log(`  tx ${hash}`)
}

patchEnvRelic(relic, net)

const meta = {
  network: net === 'mainnet' ? 'robinhood-mainnet' : 'robinhood-testnet',
  chainId: chain.id,
  relicNft: relic,
  deployer: account.address,
  allowlist: allow,
  mintOpenOnDeploy,
  houses: houses.map((h) => ({
    ...h,
    houseId: houseIdBytes(h.id),
    keyed: true,
    mintOpen: mintOpenOnDeploy,
  })),
  explorer: `${chain.blockExplorers.default.url}/address/${relic}`,
  deployedAt: new Date().toISOString(),
}
writeDeployment(net, meta)

console.log('\nDone.')
console.log(`RelicNFT: ${relic}`)
console.log(`Explorer: ${meta.explorer}`)
console.log('Houses are KEYED but mint is', mintOpenOnDeploy ? 'OPEN' : 'CLOSED')
if (!mintOpenOnDeploy) {
  console.log('When ready: pnpm contracts:open-mint')
  console.log('Or one house: pnpm contracts:open-mint -- --house=nyan')
}
console.log('Add more allowlist: pnpm contracts:allowlist -- --add=0xabc,0xdef')
console.log('Add house later: pnpm contracts:upsert-house -- --id=newmeme --cap=100 --max=1')
console.log(`Restart pnpm dev · NEXT_PUBLIC_CHAIN_ENV=${net}`)
