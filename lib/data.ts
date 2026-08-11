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
    title: 'The First Neighbors',
    body: 'Nyan Cat and the earliest relics mark the root of the family tree — culture before the chain.',
  },
  {
    year: '2013',
    title: 'Doge Enters the Block',
    body: 'Such wow. Doge kicks off the memecoin era that the archive is built to remember.',
  },
  {
    year: '2017',
    title: 'The Great Fork',
    body: 'Chad, Wojak and the reaction-meme dynasty branch off — each house with its own bloodline.',
  },
  {
    year: '2021',
    title: 'GM Renaissance',
    body: 'On-chain culture explodes. The idea of a shared meme archive starts to take shape.',
  },
  {
    year: '2026',
    title: 'Neighborhood on Robinhood Chain',
    body: 'Landing the archive on Robinhood Chain — an EVM L2 — with $NBR as the neighborhood currency at launch.',
  },
]

export const features = [
  {
    title: 'Hashed relics',
    body: 'Each meme in the archive is content-addressed and recorded on-chain so the record can outlive any single host.',
    tag: 'On-chain record',
  },
  {
    title: 'Ronte provenance',
    body: 'Ronte is our label for originality checks — tracing a meme back to its earliest known source before it joins the neighborhood.',
    tag: 'Provenance',
  },
  {
    title: '$NBR utility',
    body: 'At launch, $NBR is meant to align collectors and curators: stake against meme houses, vote on the archive, reward creators.',
    tag: 'Token',
  },
  {
    title: 'The Family Tree',
    body: 'Explore how every meme descends from its ancestors in a living genealogy of internet culture.',
    tag: 'Genealogy',
  },
]

/** Qualitative utility only — no supply, APR, or allocation until launch. */
export const tokenUtility = [
  {
    title: 'Stake',
    body: 'Lock $NBR against meme houses to signal belief and rank the skyline. Exact rewards publish at launch.',
  },
  {
    title: 'Vote',
    body: 'Holders help decide which memes get archived and how the treasury is steered — governance, not a prospectus.',
  },
  {
    title: 'Reward',
    body: 'Original creators are meant to earn when their relics circulate. Rates and split TBD with the token launch.',
  },
]

export const proposals = [
  { id: 'NBR-042', title: 'Archive the "This is Fine" dog as a Genesis relic', for: 82, status: 'Preview' },
  { id: 'NBR-041', title: 'Prioritize pre-2015 memes in the first curation wave', for: 67, status: 'Preview' },
  { id: 'NBR-039', title: 'Ship Ronte provenance checks with the first mint wave', for: 94, status: 'Preview' },
]
