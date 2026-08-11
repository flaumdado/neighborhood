'use client'

import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { useRef } from 'react'
import { GlowButton } from '@/components/kit/glow-button'
import { MemeNFTCard } from '@/components/meme-nft-card'
import { memes } from '@/lib/data'
import { X_URL, XIcon } from '@/lib/socials'

const floating = [
  { meme: memes[0], className: 'left-[1%] top-[12%] w-40 sm:w-48 -rotate-6', delay: 0.2, drift: [-14, 14] },
  { meme: memes[1], className: 'right-[2%] top-[6%] w-36 sm:w-44 rotate-6', delay: 0.35, drift: [12, -12] },
  { meme: memes[4], className: 'left-[5%] bottom-[6%] w-32 sm:w-40 rotate-3', delay: 0.5, drift: [10, -8] },
  { meme: memes[3], className: 'right-[4%] bottom-[8%] w-36 sm:w-44 -rotate-3', delay: 0.65, drift: [-10, 12] },
]

const word = {
  hidden: { opacity: 0, y: 32, rotate: -2 },
  show: { opacity: 1, y: 0, rotate: 0 },
}

export function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [0, 140])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section id="top" ref={ref} className="relative overflow-hidden pb-20 pt-32 sm:pt-40">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-2 rainbow-strip animate-rainbow" />
      <div className="pointer-events-none absolute inset-0 noise-overlay opacity-[0.07] mix-blend-overlay" />

      <motion.div style={{ opacity }} className="pointer-events-none absolute inset-0 hidden lg:block">
        {floating.map(({ meme, className, delay, drift }, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.8, y: 40 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: drift,
            }}
            transition={{
              opacity: { delay, duration: 0.7 },
              scale: { delay, duration: 0.7 },
              y: {
                delay,
                duration: 5.5 + i,
                repeat: Number.POSITIVE_INFINITY,
                repeatType: 'reverse',
                ease: 'easeInOut',
              },
            }}
            className={`pointer-events-auto absolute ${className}`}
          >
            <MemeNFTCard meme={meme} priority />
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        style={{ y }}
        className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-5 text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 12, rotate: -3 }}
          animate={{ opacity: 1, y: 0, rotate: -2 }}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-block border-[3px] border-foreground bg-lime px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest text-background"
        >
          Robinhood Chain · coming soon
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="font-display text-stamp mb-3 text-lime text-glow text-2xl sm:text-3xl"
        >
          Neighborhood
        </motion.p>

        <motion.h1
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.1, delayChildren: 0.12 }}
          className="font-display text-stamp text-balance text-5xl leading-[0.9] sm:text-7xl lg:text-8xl"
        >
          <motion.span variants={word} className="block">
            The family of memes
          </motion.span>
          <motion.span variants={word} className="mt-2 block">
            that <span className="text-hot">never</span>{' '}
            <span className="text-cyan">forgets</span>
          </motion.span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.6 }}
          className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          Internet culture, hashed and housed. Preview the archive now — mints, Ronte checks, and{' '}
          <span className="font-mono font-bold text-lime">$NBR</span> utility drop with the launch.
          Numbers TBA. Vibes permanent.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-9 flex flex-col items-center gap-4 sm:flex-row"
        >
          <GlowButton href={X_URL} external>
            <XIcon className="size-4" />
            Follow on X
          </GlowButton>
          <GlowButton href="#archive" variant="ghost">
            Loot the Archive
            <ArrowUpRight className="size-4" />
          </GlowButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.85 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-3 font-mono text-[11px] font-bold uppercase tracking-wider"
        >
          <span className="border-[3px] border-foreground bg-card px-3 py-1.5">
            Chain <span className="text-lime">Robinhood</span>
          </span>
          <span className="border-[3px] border-foreground bg-card px-3 py-1.5">
            Archive <span className="text-hot">preview</span>
          </span>
          <span className="border-[3px] border-foreground bg-card px-3 py-1.5">
            $NBR <span className="text-cyan">TBA</span>
          </span>
        </motion.div>
      </motion.div>
    </section>
  )
}
