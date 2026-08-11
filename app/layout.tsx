import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Neighborhood — On-chain Crypto Meme Archive',
  description:
    'The family of memes that never forgets. Hashed, front-ronte NFTs of the greatest crypto memes, secured forever on-chain. Stake $NBR, govern the archive, and collect the culture.',
  keywords: [
    'Neighborhood',
    'NBR',
    'crypto meme archive',
    'meme NFT',
    'on-chain memes',
    'memecoin',
    'DAO',
    'Solana',
    'Ethereum',
    'meme staking',
  ],
  openGraph: {
    title: 'Neighborhood — On-chain Crypto Meme Archive',
    description:
      'The family of memes that never forgets. Hashed meme NFTs, $NBR staking, DAO governance and the family tree of internet culture.',
    type: 'website',
  },
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#050505',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
