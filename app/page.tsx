import { Navbar } from '@/components/sections/navbar'
import { Hero } from '@/components/sections/hero'
import { MemeMarquee } from '@/components/sections/meme-marquee'
import { Features } from '@/components/sections/features'
import { Archive } from '@/components/sections/archive'
import { Timeline } from '@/components/sections/timeline'
import { Tokenomics } from '@/components/sections/tokenomics'
import { RontePacks } from '@/components/sections/ronte-packs'
import { Dao } from '@/components/sections/dao'
import { Skyline } from '@/components/sections/skyline'
import { CtaFooter } from '@/components/sections/cta-footer'

export default function Page() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-background">
      <Navbar />
      <Hero />
      <MemeMarquee />
      <Features />
      <Archive />
      <Timeline />
      <Tokenomics />
      <RontePacks />
      <Dao />
      <Skyline />
      <CtaFooter />
    </main>
  )
}
