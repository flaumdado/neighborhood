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
      eyebrow="Ronte packs · preview"
      title={<>Meet the neighbors</>}
      subtitle="Try the pack rip UI. On-chain minting and fairness proofs ship with the launch — this preview is local and free."
    >
      <div className="mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-2">
        <div className="relative flex justify-center">
          <div className="pointer-events-none absolute inset-0 m-auto size-64 rounded-full bg-lime/20 blur-[100px]" />
          <AnimatePresence mode="wait">
            {!opened ? (
              <motion.button
                key="pack"
                type="button"
                onClick={openPack}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
                exit={{ opacity: 0, scale: 0.8, rotateY: 90 }}
                transition={{ y: { repeat: Number.POSITIVE_INFINITY, duration: 3, ease: 'easeInOut' } }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="relative flex aspect-[3/4] w-56 flex-col items-center justify-center gap-4 rounded-3xl border border-lime/30 bg-gradient-to-b from-lime/15 to-white/[0.03] backdrop-blur-xl shadow-[0_0_60px_-12px_rgba(184,255,0,0.5)]"
                aria-label="Open a Ronte pack"
              >
                <Sparkles className="size-10 text-lime" />
                <span className="font-mono text-sm uppercase tracking-[0.2em] text-lime">
                  Ronte Pack
                </span>
                <span className="text-xs text-muted-foreground">Tap to rip</span>
              </motion.button>
            ) : (
              <motion.div key="cards" className="grid w-full grid-cols-3 gap-3">
                {drop.map((meme, i) => (
                  <motion.div
                    key={meme.ticker}
                    initial={{ opacity: 0, y: -60, rotate: -8 }}
                    animate={{ opacity: 1, y: 0, rotate: 0 }}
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
          <h3 className="text-2xl font-semibold">Random. Rare. Coming on-chain.</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Ronte packs will draw from the family tree on Robinhood Chain. Pull a Genesis relic and
            join its meme house — staking and rewards details publish with $NBR.
          </p>
          <ul className="mt-6 space-y-3 font-mono text-sm">
            {['UI preview only — no mint yet', 'Fair draws planned at launch', 'Genesis relics stay the rarest tier'].map(
              (line) => (
                <li key={line} className="flex items-center gap-3 text-muted-foreground">
                  <span className="size-1.5 rounded-full bg-lime shadow-[0_0_8px_rgba(184,255,0,0.8)]" />
                  {line}
                </li>
              ),
            )}
          </ul>
          <div className="mt-8">
            {opened ? (
              <GlowButton onClick={openPack} variant="ghost">
                <RefreshCw className="size-4" />
                Rip another pack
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
