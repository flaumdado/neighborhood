'use client'

import { http, createConfig, createStorage, cookieStorage, injected } from 'wagmi'
import { walletConnect } from 'wagmi/connectors'
import { robinhoodChain } from '@/lib/chain'

/**
 * Injected (MetaMask etc.) + WalletConnect.
 * WalletConnect only in the browser — provider touches indexedDB during SSR.
 */
const projectId =
  process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID?.trim() ||
  'neighborhood_dev_placeholder_replace_me'

const connectors = [
  injected({
    shimDisconnect: true,
  }),
  ...(typeof window !== 'undefined'
    ? [
        walletConnect({
          projectId,
          metadata: {
            name: 'Neighborhood',
            description: 'On-chain crypto meme archive on Robinhood Chain',
            url: 'https://www.neighborhood.cards',
            icons: ['https://www.neighborhood.cards/icon.svg'],
          },
          showQrModal: true,
        }),
      ]
    : []),
]

export const wagmiConfig = createConfig({
  chains: [robinhoodChain],
  connectors,
  storage: createStorage({ storage: cookieStorage }),
  transports: {
    [robinhoodChain.id]: http(robinhoodChain.rpcUrls.default.http[0]),
  },
  ssr: true,
})
