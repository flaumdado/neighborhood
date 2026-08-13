import { type Address, isAddress } from 'viem'

/** Relic NFT on Robinhood Chain. Empty until deployed — inventory stays empty-ready. */
export function getRelicNftAddress(): Address | null {
  const raw = process.env.NEXT_PUBLIC_RELIC_NFT_ADDRESS?.trim()
  if (!raw || !isAddress(raw)) return null
  return raw
}

export const RELIC_NFT_READY = getRelicNftAddress() !== null

/** Wave 0: allowlist mint without $NBR. Public mint later requires token. */
export const MVP_MINT_MODE = 'wave0_allowlist' as const
