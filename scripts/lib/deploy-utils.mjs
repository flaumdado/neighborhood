import 'dotenv/config'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  createPublicClient,
  createWalletClient,
  defineChain,
  formatEther,
  http,
  isAddress,
  keccak256,
  stringToBytes,
} from 'viem'
import { privateKeyToAccount } from 'viem/accounts'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
/** Repo root (this file lives in scripts/lib/) */
export const root = path.join(__dirname, '../..')

export const chains = {
  testnet: defineChain({
    id: 46630,
    name: 'Robinhood Chain Testnet',
    nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
    rpcUrls: { default: { http: ['https://rpc.testnet.chain.robinhood.com'] } },
    blockExplorers: {
      default: { name: 'Blockscout', url: 'https://explorer.testnet.chain.robinhood.com' },
    },
    testnet: true,
  }),
  mainnet: defineChain({
    id: 4663,
    name: 'Robinhood Chain',
    nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
    rpcUrls: { default: { http: ['https://rpc.mainnet.chain.robinhood.com'] } },
    blockExplorers: {
      default: { name: 'Blockscout', url: 'https://robinhoodchain.blockscout.com' },
    },
  }),
}

export function houseIdBytes(id) {
  return keccak256(stringToBytes(id))
}

export function loadArtifact() {
  const outPath = path.join(root, 'contracts/out/RelicNFT.json')
  if (!fs.existsSync(outPath)) {
    console.error('Missing artifact. Run: pnpm contracts:compile')
    process.exit(1)
  }
  return JSON.parse(fs.readFileSync(outPath, 'utf8'))
}

export function loadHouseSeed() {
  return JSON.parse(fs.readFileSync(path.join(root, 'contracts/houses.seed.json'), 'utf8'))
}

export function parseAllowlist(extraCsv, deployer) {
  const extra = (extraCsv || '')
    .split(',')
    .map((s) => s.trim())
    .filter((s) => isAddress(s))
  return [...new Set([deployer, ...extra])]
}

export function resolveNetwork() {
  const raw = (process.env.DEPLOY_NETWORK || process.env.NEXT_PUBLIC_CHAIN_ENV || 'testnet')
    .toLowerCase()
    .trim()
  return raw === 'mainnet' ? 'mainnet' : 'testnet'
}

export function getClients(network = resolveNetwork()) {
  const chain = chains[network]
  const rpc =
    process.env.RH_RPC_URL ||
    (network === 'mainnet'
      ? 'https://rpc.mainnet.chain.robinhood.com'
      : 'https://rpc.testnet.chain.robinhood.com')

  const pk = process.env.DEPLOYER_PRIVATE_KEY?.trim()
  if (!pk) {
    console.error('Set DEPLOYER_PRIVATE_KEY=0x... in .env')
    if (network === 'testnet') {
      console.error('Faucet: https://faucet.testnet.chain.robinhood.com')
    }
    process.exit(1)
  }

  const account = privateKeyToAccount(pk.startsWith('0x') ? pk : `0x${pk}`)
  const publicClient = createPublicClient({ chain, transport: http(rpc) })
  const walletClient = createWalletClient({ account, chain, transport: http(rpc) })
  return { network, chain, rpc, account, publicClient, walletClient }
}

export async function requireBalance(publicClient, address, network) {
  const bal = await publicClient.getBalance({ address })
  console.log(`deployer ${address}`)
  console.log(`balance  ${formatEther(bal)} ETH (${network})`)
  if (bal === 0n) {
    if (network === 'testnet') {
      console.error('Need testnet ETH → https://faucet.testnet.chain.robinhood.com')
    } else {
      console.error('Need mainnet ETH for gas')
    }
    process.exit(1)
  }
}

export function getRelicAddress() {
  const fromEnv = process.env.NEXT_PUBLIC_RELIC_NFT_ADDRESS?.trim()
  if (fromEnv && isAddress(fromEnv)) return fromEnv
  const network = resolveNetwork()
  const file = path.join(root, 'contracts/deployments', `${network}.json`)
  if (fs.existsSync(file)) {
    const meta = JSON.parse(fs.readFileSync(file, 'utf8'))
    if (meta.relicNft && isAddress(meta.relicNft)) return meta.relicNft
  }
  console.error('Set NEXT_PUBLIC_RELIC_NFT_ADDRESS or deploy first')
  process.exit(1)
}

export function writeDeployment(network, meta) {
  const dir = path.join(root, 'contracts/deployments')
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, `${network}.json`), JSON.stringify(meta, null, 2))
}

export function patchEnvRelic(address, network) {
  const envPath = path.join(root, '.env')
  let envText = fs.existsSync(envPath) ? fs.readFileSync(envPath, 'utf8') : ''
  if (/^NEXT_PUBLIC_RELIC_NFT_ADDRESS=/m.test(envText)) {
    envText = envText.replace(
      /^NEXT_PUBLIC_RELIC_NFT_ADDRESS=.*$/m,
      `NEXT_PUBLIC_RELIC_NFT_ADDRESS=${address}`,
    )
  } else {
    envText += `\nNEXT_PUBLIC_RELIC_NFT_ADDRESS=${address}\n`
  }
  if (/^NEXT_PUBLIC_CHAIN_ENV=/m.test(envText)) {
    envText = envText.replace(/^NEXT_PUBLIC_CHAIN_ENV=.*$/m, `NEXT_PUBLIC_CHAIN_ENV=${network}`)
  } else {
    envText += `NEXT_PUBLIC_CHAIN_ENV=${network}\n`
  }
  fs.writeFileSync(envPath, envText)
}
