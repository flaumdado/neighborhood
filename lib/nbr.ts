import { type Address, isAddress } from 'viem'

/** $NBR ERC-20 on Robinhood Chain. Empty / invalid → UI shows TBA. */
export function getNbrTokenAddress(): Address | null {
  const raw = process.env.NEXT_PUBLIC_NBR_TOKEN_ADDRESS?.trim()
  if (!raw || !isAddress(raw)) return null
  return raw
}

export const NBR_READY = getNbrTokenAddress() !== null
