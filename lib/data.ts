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
    body: 'Nyan Cat and the earliest relics are minted as Genesis blocks — the root of the family tree.',
  },
  {
    year: '2013',
    title: 'Doge Enters the Block',
    body: 'Such wow. The Genesis Doge is hashed on-chain, kicking off the memecoin era of the archive.',
  },
  {
    year: '2017',
    title: 'The Great Fork',
    body: 'Chad, Wojak and the reaction-meme dynasty branch off, each verified against its ancestor.',
  },
  {
    year: '2021',
    title: 'GM Renaissance',
    body: 'On-chain culture explodes. The DAO forms and $NBR launches to govern the archive.',
  },
  {
    year: '2024',
    title: 'The Ronte Protocol',
    body: 'Front-ronte verification goes live — every meme provably traced to its original creator.',
  },
]

export const features = [
  {
    title: 'Hashed Storage',
    body: 'Every meme is content-addressed and hashed on-chain. Immutable, permanent, and impossible to forge.',
    tag: 'IPFS + on-chain',
  },
  {
    title: 'Originality Verification',
    body: 'Our front-ronte engine traces each meme to its true origin, so provenance is never in dispute.',
    tag: 'Ronte Protocol',
  },
  {
    title: '$NBR Staking',
    body: 'Stake $NBR against meme houses to earn rewards and boost their rank in the neighborhood.',
    tag: 'Yield',
  },
  {
    title: 'The Family Tree',
    body: 'Explore how every meme descends from its ancestors in a living, on-chain genealogy.',
    tag: 'Genealogy',
  },
]

export const tokenomics = [
  {
    title: 'Stake',
    body: 'Lock $NBR to secure the archive and earn a share of minting and marketplace fees.',
    stat: 18.4,
    statSuffix: '% APR',
  },
  {
    title: 'Vote',
    body: 'Every token is a ballot. Decide which memes get archived and how the treasury is spent.',
    stat: 100,
    statSuffix: '% on-chain',
  },
  {
    title: 'Reward',
    body: 'Original meme creators earn perpetual royalties every time their relic changes hands.',
    stat: 5,
    statSuffix: '% royalties',
  },
]

export const proposals = [
  { id: 'NBR-042', title: 'Archive the "This is Fine" dog as a Genesis relic', for: 82, status: 'Live' },
  { id: 'NBR-041', title: 'Increase staking rewards for pre-2015 memes', for: 67, status: 'Live' },
  { id: 'NBR-039', title: 'Fund the Ronte v2 verification upgrade', for: 94, status: 'Passed' },
]
