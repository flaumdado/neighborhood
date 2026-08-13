import { Navbar } from '@/components/sections/navbar'
import { Hero } from '@/components/sections/hero'
import { MemeMarquee } from '@/components/sections/meme-marquee'
import { Wave0Roadmap } from '@/components/sections/wave0-roadmap'
import { Features } from '@/components/sections/features'
import { Archive } from '@/components/sections/archive'
import { Tokenomics } from '@/components/sections/tokenomics'
import { CtaFooter } from '@/components/sections/cta-footer'

export default function Page() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-background">
      <Navbar />
      <Hero />
      <MemeMarquee />
      <Wave0Roadmap />
      <Features />
      <Archive />
      <Tokenomics />
      <CtaFooter />
    </main>
  )
}
