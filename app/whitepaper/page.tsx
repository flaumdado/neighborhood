import type { Metadata } from 'next'
import { WhitepaperView } from '@/components/sections/whitepaper-view'

export const metadata: Metadata = {
  title: 'Neighborhood Whitepaper — The family of memes that never forgets',
  description:
    'The Paper: Neighborhood’s idea for an on-chain meme archive on Robinhood Chain — houses, relics, Ronte, $NBR utility. Numbers TBA. Vibes permanent.',
  openGraph: {
    title: 'Neighborhood — The Paper',
    description:
      'Internet culture, hashed and housed. Archive, Ronte, $NBR, DAO, skyline — utility first, supply later.',
  },
}

export default function WhitepaperPage() {
  return <WhitepaperView />
}
