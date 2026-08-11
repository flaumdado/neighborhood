'use client'

import { AnimatePresence, motion } from 'motion/react'
import { Sparkles, RefreshCw } from 'lucide-react'
import { useState } from 'react'
import { GlowButton } from '@/components/kit/glow-button'
import { MemeNFTCard } from '@/components/meme-nft-card'
import { SectionWrapper } from '@/components/kit/section-wrapper'
import { memes } from '@/lib/data'

function shuffle<T>(arr: T[]) {
  return [...arr].sort(() => Math.random() - 0.5)
}

export function RontePacks() {
  const [opened, setOpened] = useState(false)
  const [drop, setDrop] = useState(() => memes.slice(0, 3))

  function openPack() {
    setDrop(shuffle(memes).slice(0, 3))
    setOpened(true)
  }

  return (
    <SectionWrapper
      id="ronte"
      eyebrow="ronte packs · free demo"
      title={<>Rip a pack. Blame RNG.</>}
      subtitle="Local preview only — no mint, no wallet. Real packs + fair draws land with the Robinhood Chain launch."
    >
      <div className="mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-2">
        <div className="relative flex justify-center">
          <AnimatePresence mode="wait">
            {!opened ? (
              <motion.button
                key="pack"
                type="button"
                onClick={openPack}
                initial={{ opacity: 0, scale: 0.9, rotate: -4 }}
                animate={{ opacity: 1, scale: 1, rotate: -3, y: [0, -8, 0] }}
                exit={{ opacity: 0, scale: 0.8, rotate: 12 }}
                transition={{ y: { repeat: Number.POSITIVE_INFINITY, duration: 2.6, ease: 'easeInOut' } }}
                whileHover={{ scale: 1.05, rotate: 2 }}
                whileTap={{ scale: 0.96 }}
                className="relative flex aspect-[3/4] w-56 flex-col items-center justify-center gap-4 border-[3px] border-foreground bg-hot text-background shadow-[8px_8px_0_0_#b8ff00]"
                aria-label="Open a Ronte pack"
              >
                <div className="absolute inset-x-0 top-0 h-2 rainbow-strip animate-rainbow" />
                <Sparkles className="size-10" />
                <span className="font-display text-xl uppercase">Ronte Pack</span>
                <span className="font-mono text-xs font-bold uppercase tracking-widest">
                  tap to rip
                </span>
              </motion.button>
            ) : (
              <motion.div key="cards" className="grid w-full grid-cols-3 gap-3">
                {drop.map((meme, i) => (
                  <motion.div
                    key={meme.ticker}
                    initial={{ opacity: 0, y: -60, rotate: -10 }}
                    animate={{ opacity: 1, y: 0, rotate: i % 2 === 0 ? -2 : 2 }}
                    transition={{
                      delay: i * 0.12,
                      type: 'spring',
                      stiffness: 220,
                      damping: 16,
                    }}
                  >
                    <MemeNFTCard meme={meme} />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div>
          <h3 className="font-display text-3xl uppercase">Random. Rare. Later on-chain.</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Packs will pull from the family tree on Robinhood Chain. Hit Genesis and you join that
            meme house — staking details ride with $NBR.
          </p>
          <ul className="mt-6 space-y-3 font-mono text-sm font-bold">
            {[
              'UI demo — zero mint',
              'Fair draws planned at launch',
              'Genesis stays the spicy tier',
            ].map((line) => (
              <li key={line} className="flex items-center gap-3 text-muted-foreground">
                <span className="size-3 border-[2px] border-foreground bg-lime" />
                {line}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            {opened ? (
              <GlowButton onClick={openPack} variant="ghost">
                <RefreshCw className="size-4" />
                Rip again
              </GlowButton>
            ) : (
              <GlowButton onClick={openPack}>Open a Ronte Pack</GlowButton>
            )}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
