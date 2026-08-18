import nyan from '@/data/houses/nyan.json'
import doge from '@/data/houses/doge.json'
import pepe from '@/data/houses/pepe.json'
import chad from '@/data/houses/chad.json'
import wojak from '@/data/houses/wojak.json'
import gm from '@/data/houses/gm.json'

export type RonteStatus = 'draft' | 'pending' | 'attested'

export type EvidenceItem = {
  url: string
  note: string
  date: string
  kind: 'archive' | 'social' | 'kym' | 'other'
}

export type HouseProvenance = {
  id: string
  mediaPath: string
  contentHash: string
  ronteStatus: RonteStatus
  attestedAt: string | null
  attestTx?: string | null
  evidence: EvidenceItem[]
  disclaimer: string
}

const items = [nyan, doge, pepe, chad, wojak, gm] as HouseProvenance[]

export const houseProvenanceList = items
export const houseProvenanceById = Object.fromEntries(
  items.map((item) => [item.id, item]),
) as Record<string, HouseProvenance>

export function getHouseProvenance(houseId: string): HouseProvenance | null {
  return houseProvenanceById[houseId] ?? null
}

export function shortHash(hash: string, chars = 6) {
  if (!hash || hash.length < chars * 2 + 2) return hash
  return `${hash.slice(0, chars + 2)}…${hash.slice(-chars)}`
}

export function ronteStatusFromChain(value: number): RonteStatus {
  if (value === 2) return 'attested'
  if (value === 1) return 'pending'
  return 'draft'
}

export function ronteStatusToChain(value: RonteStatus): 0 | 1 | 2 {
  if (value === 'attested') return 2
  if (value === 'pending') return 1
  return 0
}
