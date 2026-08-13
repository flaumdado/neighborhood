/** Domain model for MVP — off-chain seed now, on-chain later. */

export type HouseStatus = 'draft' | 'ronte_pending' | 'keyed' | 'mint_open'

export type RelicRarity = 'Genesis' | 'Legendary' | 'Rare' | 'Classic'

export type House = {
  id: string
  name: string
  ticker: string
  year: string
  image: string
  status: HouseStatus
  /** Short lore for site / X */
  blurb: string
  /** Max relics planned for this house (MVP soft cap; enforce on-chain later) */
  supplyCap: number
  maxPerWallet: number
}

export type Relic = {
  /** On-chain token id when live; local placeholder before contract */
  tokenId: string
  houseId: string
  name: string
  rarity: RelicRarity
  image: string
  /** Content fingerprint — real hash at settlement */
  contentHash: string
  owner?: `0x${string}`
}

/** Genesis roster (≈630 total). Status stays draft until admin keys them. */
export const houses: House[] = [
  {
    id: 'nyan',
    name: 'Nyan Relic',
    ticker: 'NYAN',
    year: '2011',
    image: '/memes/nyan-relic.png',
    status: 'draft',
    blurb: 'First neighbor energy. Genesis flight path.',
    supplyCap: 80,
    maxPerWallet: 1,
  },
  {
    id: 'doge',
    name: 'Genesis Doge',
    ticker: 'DOGE',
    year: '2013',
    image: '/memes/genesis-doge.png',
    status: 'draft',
    blurb: 'Such archive. Very house key. Wow.',
    supplyCap: 80,
    maxPerWallet: 1,
  },
  {
    id: 'pepe',
    name: 'Pepe Classic',
    ticker: 'PEPE',
    year: '2015',
    image: '/memes/pepe-classic.png',
    status: 'draft',
    blurb: 'Rare feels. Feels rare.',
    supplyCap: 120,
    maxPerWallet: 1,
  },
  {
    id: 'chad',
    name: 'Chad Block',
    ticker: 'CHAD',
    year: '2017',
    image: '/memes/chad-block.png',
    status: 'draft',
    blurb: 'Yes. House. Now.',
    supplyCap: 100,
    maxPerWallet: 1,
  },
  {
    id: 'wojak',
    name: 'Wojak Stack',
    ticker: 'WOJK',
    year: '2018',
    image: '/memes/wojak-stack.png',
    status: 'draft',
    blurb: 'He knows. He waits for Wave 0.',
    supplyCap: 100,
    maxPerWallet: 1,
  },
  {
    id: 'gm',
    name: 'GM Sun',
    ticker: 'GM',
    year: '2021',
    image: '/memes/gm-sun.png',
    status: 'draft',
    blurb: 'Morning in the district.',
    supplyCap: 150,
    maxPerWallet: 2,
  },
]

export function getHouse(id: string) {
  return houses.find((h) => h.id === id)
}

export function houseStatusLabel(status: HouseStatus) {
  switch (status) {
    case 'draft':
      return 'Queued'
    case 'ronte_pending':
      return 'Ronte pending'
    case 'keyed':
      return 'House keyed'
    case 'mint_open':
      return 'Mint open'
  }
}
