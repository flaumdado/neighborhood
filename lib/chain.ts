import { defineChain, type Chain } from 'viem'

/** Robinhood Chain mainnet */
export const robinhoodMainnet = defineChain({
  id: 4663,
  name: 'Robinhood Chain',
  nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
  rpcUrls: {
    default: { http: ['https://rpc.mainnet.chain.robinhood.com'] },
  },
  blockExplorers: {
    default: {
      name: 'Blockscout',
      url: 'https://robinhoodchain.blockscout.com',
    },
  },
})

/** Robinhood Chain testnet — use for MVP testing */
export const robinhoodTestnet = defineChain({
  id: 46630,
  name: 'Robinhood Chain Testnet',
  nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
  rpcUrls: {
    default: { http: ['https://rpc.testnet.chain.robinhood.com'] },
  },
  blockExplorers: {
    default: {
      name: 'Blockscout',
      url: 'https://explorer.testnet.chain.robinhood.com',
    },
  },
  testnet: true,
})

const useTestnet =
  (process.env.NEXT_PUBLIC_CHAIN_ENV || 'testnet').toLowerCase() !== 'mainnet'

/** Active chain for the app (default: testnet while building MVP). */
export const robinhoodChain: Chain = useTestnet ? robinhoodTestnet : robinhoodMainnet

export const IS_TESTNET = useTestnet

export const TESTNET_FAUCET_URL = 'https://faucet.testnet.chain.robinhood.com'

export function shortenAddress(address: string, chars = 4) {
  if (!address || address.length < chars * 2 + 2) return address
  return `${address.slice(0, chars + 2)}…${address.slice(-chars)}`
}
