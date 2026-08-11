export type Meme = {
  name: string
  ticker: string
  year: string
  image: string
  hash: string
  rarity: 'Genesis' | 'Legendary' | 'Rare' | 'Classic'
}

export const memes: Meme[] = [
  {
    name: 'Genesis Doge',
    ticker: 'DOGE',
    year: '2013',
    image: '/memes/genesis-doge.png',
    hash: '0x9f2a…c4e1',
    rarity: 'Genesis',
  },
  {
    name: 'Pepe Classic',
    ticker: 'PEPE',
    year: '2015',
    image: '/memes/pepe-classic.png',
    hash: '0x71bd…a80f',
    rarity: 'Legendary',
  },
  {
    name: 'Wojak Stack',
    ticker: 'WOJK',
    year: '2018',
    image: '/memes/wojak-stack.png',
    hash: '0x3c9e…12aa',
    rarity: 'Rare',
  },
  {
    name: 'Nyan Relic',
    ticker: 'NYAN',
    year: '2011',
    image: '/memes/nyan-relic.png',
    hash: '0xd4f0…9b73',
    rarity: 'Genesis',
  },
  {
    name: 'Chad Block',
    ticker: 'CHAD',
    year: '2017',
    image: '/memes/chad-block.png',
    hash: '0x88a1…5e2d',
    rarity: 'Legendary',
  },
  {
    name: 'GM Sun',
    ticker: 'GM',
    year: '2021',
    image: '/memes/gm-sun.png',
    hash: '0x2b6c…f39a',
    rarity: 'Classic',
  },
]

export const trustedMemes = [
  'DOGE',
  'PEPE',
  'WOJAK',
  'NYAN CAT',
  'CHAD',
  'GM',
  'STONKS',
  'THIS IS FINE',
  'DISTRACTED BF',
  'GIGACHAD',
  'HODL',
  'WAGMI',
]

export const timeline = [
  {
    year: '2011',
    title: 'First neighbors move in',
    body: 'Nyan flies in. Genesis relics plant the root of the family tree — culture before coins.',
  },
  {
    year: '2013',
    title: 'Doge enters the chat',
    body: 'Such wow. Memecoins become a bloodline. The archive starts remembering on purpose.',
  },
  {
    year: '2017',
    title: 'The great fork',
    body: 'Chad, Wojak, and the reaction dynasty split into houses. Everyone picks a side.',
  },
  {
    year: '2021',
    title: 'GM renaissance',
    body: 'On-chain culture goes nuclear. Someone says “we should keep this forever.” Correct.',
  },
  {
    year: '2026',
    title: 'Neighborhood × Robinhood Chain',
    body: 'Family moves onto an EVM L2. $NBR becomes the neighborhood currency at launch.',
  },
]

export const features = [
  {
    title: 'Hashed relics',
    body: 'At launch, every meme gets a content hash on-chain so the receipt can outlive any host, feed, or “deleted” button.',
    tag: 'On-chain receipt',
  },
  {
    title: 'Ronte checks',
    body: 'Ronte = originality sniff test. Trace a meme to its earliest known source before it gets a house key.',
    tag: 'Provenance',
  },
  {
    title: '$NBR utility',
    body: 'Stake on meme houses, vote what stays in the archive, tip the original creators. Utility first — supply later.',
    tag: 'Token jobs',
  },
  {
    title: 'Family tree',
    body: 'See who descended from whom. Genealogy of internet culture, drawn like a chaotic family reunion.',
    tag: 'Bloodline',
  },
]

/** Qualitative utility only — no supply, APR, or allocation until launch. */
export const tokenUtility = [
  {
    title: 'Stake',
    body: 'Park $NBR on a meme house to flex belief and grow the skyline. Rewards publish at launch — not here.',
  },
  {
    title: 'Vote',
    body: 'Holders help pick which memes get archived and how the treasury moves. Governance energy, not a whitepaper flex.',
  },
  {
    title: 'Reward',
    body: 'Creators should eat when their relics circulate. Exact split drops with the $NBR launch.',
  },
]

export const proposals = [
  { id: 'NBR-042', title: 'Let the "This is Fine" dog into Genesis housing', for: 82, status: 'Preview' },
  { id: 'NBR-041', title: 'Prioritize pre-2015 relics in wave one', for: 67, status: 'Preview' },
  { id: 'NBR-039', title: 'Ship Ronte checks with the first mint wave', for: 94, status: 'Preview' },
]
