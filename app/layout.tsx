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
  title: 'Neighborhood — On-chain Meme Archive',
  description:
    'The family of memes that never forgets. A crypto meme archive coming to Robinhood Chain — hashed relics, Ronte provenance, and $NBR utility at launch.',
  keywords: [
    'Neighborhood',
    'NBR',
    'Robinhood Chain',
    'crypto meme archive',
    'meme NFT',
    'on-chain memes',
    'memecoin',
    'DAO',
    'EVM',
  ],
  openGraph: {
    title: 'Neighborhood — On-chain Meme Archive',
    description:
      'Coming to Robinhood Chain. Hashed meme relics, Ronte provenance, and $NBR — supply and allocation TBA at launch.',
    type: 'website',
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/apple-icon.png' }],
  },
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
