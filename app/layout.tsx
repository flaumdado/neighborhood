import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Archivo_Black, Space_Grotesk, Space_Mono } from 'next/font/google'
import { WalletProviders } from '@/components/wallet-providers'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const archivoBlack = Archivo_Black({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-archivo-black',
  display: 'swap',
})

const spaceMono = Space_Mono({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-space-mono',
  display: 'swap',
})

function getSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL)
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`
  return 'http://localhost:3000'
}

const siteTitle = 'Neighborhood — The Family of Memes'
const siteDescription =
  'The family of memes that never forgets. Preview archive coming to Robinhood Chain — relics, Ronte checks, and $NBR utility at launch. Supply TBA.'

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: siteTitle,
  description: siteDescription,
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
    title: siteTitle,
    description: siteDescription,
    type: 'website',
    siteName: 'Neighborhood',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 675,
        alt: 'Neighborhood — the family of memes that never forgets',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    images: ['/og.png'],
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/apple-icon.png' }],
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#09060d',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${archivoBlack.variable} ${spaceMono.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        <WalletProviders>
          {children}
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </WalletProviders>
      </body>
    </html>
  )
}
