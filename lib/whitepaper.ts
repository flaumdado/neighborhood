export type PaperBlock = {
  stamp?: string
  stampColor?: 'lime' | 'hot' | 'cyan'
  title: string
  body: string[]
  bullets?: string[]
}

export const whitepaperIntro = {
  eyebrow: 'the paper · not financial advice',
  title: 'Neighborhood',
  subtitle:
    'The family of memes that never forgets. Internet culture, hashed and housed — on Robinhood Chain. Numbers TBA. Vibes permanent.',
}

export const whitepaperBlocks: PaperBlock[] = [
  {
    stamp: '01 · thesis',
    stampColor: 'lime',
    title: 'One sentence',
    body: [
      'Neighborhood is an on-chain meme archive district: culture gets a house, a receipt, and a job — not just a ticker and a chart.',
    ],
  },
  {
    stamp: '02 · problem',
    stampColor: 'hot',
    title: 'Feeds forget on purpose',
    body: [
      'Memes are the native language of the internet. They also get deleted, ripped from context, cloned with zero provenance, and turned into coins that forget the culture that made them loud.',
      'Original creators often eat dust while timelines farm engagement. Screenshots rot. “Official” is whoever yelled last.',
    ],
    bullets: [
      'No permanent address for culture',
      'No fingerprint when hosts die',
      'No clean path for creators to get paid',
    ],
  },
  {
    stamp: '03 · idea',
    stampColor: 'cyan',
    title: 'Build a district, not a chart',
    body: [
      'Every major meme-bloodline gets a house. Inside live relics — official exhibit cards. The district currency is $NBR. Your wallet is the passport.',
      'Without a wallet, the site is a billboard. With a wallet, you can become a neighbor.',
    ],
    bullets: [
      'ARCHIVE = the whole district',
      'HOUSE = one bloodline (DOGE, PEPE, NYAN…)',
      'RELIC = hashed exhibit you can hold',
    ],
  },
  {
    stamp: '04 · objects',
    stampColor: 'lime',
    title: 'The furniture of the neighborhood',
    body: [
      'Relics are on-chain exhibits: media + metadata, house id, rarity, and (next) a content hash plus Ronte status. Neighbors don’t upload random JPEGs — the team settles culture; neighbors mint, pack, and claim what was opened.',
      'Ronte is the originality sniff test: earliest-known source evidence + curator attestation. Wave 0 ships the house + claim rails first; full hash/evidence receipts are the next honest layer — a stack, not a miracle.',
    ],
  },

  {
    stamp: '05 · $NBR',
    stampColor: 'hot',
    title: 'Currency with jobs',
    body: [
      'Utility first. Supply later. $NBR is how neighbors stake belief on houses, vote what stays in the archive, and tip the bloodlines that built the culture.',
    ],
    bullets: [
      'Stake → grow the skyline',
      'Vote → steer the district',
      'Reward → creators eat when relics circulate',
    ],
  },
  {
    stamp: '06 · drops',
    stampColor: 'cyan',
    title: 'How relics hit wallets',
    body: [
      'A drop is a wave when relics or packs become claimable — not Telegram merch spam. Wave 0 is settlement: waitlist → allowlist → free mint (gas only), no $NBR yet. Later waves and packs bring the token gate.',
    ],
    bullets: [
      'Wave 0 Settlement — ~100 waitlist spots, ~630 genesis relics across 6 houses',
      'Wave 1 Expansion — new houses / audience, $NBR gate',
      'Public / packs — broader mint with fair RNG later',
      'Ronte Pack — Genesis stays spicy',
      'Creator + stake loyalty — when rails mature',
    ],
  },
  {
    stamp: '07 · journey',
    stampColor: 'lime',
    title: 'Neighbor flow',
    body: [
      'Browse houses without a wallet → connect on Robinhood Chain → join Wave 0 waitlist → after sync + open mint, claim relics to your cabinet shelf → later stake $NBR, vote, watch the skyline.',
      'Connect ≠ mint. Waitlist ≠ claim until allowlist is synced and mint is open.',
    ],
  },
  {
    stamp: '08 · rails',
    stampColor: 'hot',
    title: 'Tech posture',
    body: [
      'Robinhood Chain testnet (46630) for MVP rails; mainnet (4663) for launch. Wagmi wallet stack. Neon waitlist → on-chain allowlist. RelicNFT with house id + rarity today; content hash + Ronte evidence next. $NBR ERC-20 when deployed. Admin settles; DAO inherits keys.',
      'No fake APR. No invented FDV. If a number isn’t real, the surface says TBA.',
    ],
  },
  {
    stamp: '09 · rules',
    stampColor: 'cyan',
    title: 'House rules',
    body: [],
    bullets: [
      'Culture before coin charts',
      'Receipts > vibes-only (hash + evidence + attestation)',
      'Utility before supply theater',
      'Creators should eat',
      'Team boots the district; DAO inherits the keys',
      'Not affiliated with Robinhood Markets, Inc.',
    ],
  },
  {
    stamp: '10 · build',
    stampColor: 'lime',
    title: 'Ship order',
    body: [
      'A wallet → B houses + RelicNFT + cabinet → C Wave 0 waitlist/mint → D Ronte receipts on relics → E Wave 1 / $NBR mint → F packs → G stake/skyline → H DAO.',
    ],
  },
]
