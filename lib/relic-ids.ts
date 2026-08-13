import { keccak256, stringToBytes, type Address } from 'viem'
import { getRelicNftAddress } from '@/lib/relics'
import type { RelicRarity } from '@/lib/houses'

export function houseIdBytes(houseId: string) {
  return keccak256(stringToBytes(houseId))
}

export const rarityToIndex: Record<RelicRarity, number> = {
  Genesis: 0,
  Legendary: 1,
  Rare: 2,
  Classic: 3,
}

export const indexToRarity: RelicRarity[] = ['Genesis', 'Legendary', 'Rare', 'Classic']

export function relicContractAddress(): Address | null {
  return getRelicNftAddress()
}
