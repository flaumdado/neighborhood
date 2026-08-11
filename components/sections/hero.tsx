'use client'

import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowUpRight, ShieldCheck } from 'lucide-react'
import { useRef } from 'react'
import { GlowButton } from '@/components/kit/glow-button'
import { MemeNFTCard } from '@/components/meme-nft-card'
import { memes } from '@/lib/data'

const floating = [
  { meme: memes[0], className: 'left-[2%] top-[14%] w-40 sm:w-48', delay: 0.2, drift: [-14, 14] },
  { meme: memes[1], className: 'right-[3%] top-[8%] w-36 sm:w-44', delay: 0.35, drift: [12, -12] },
  { meme: memes[4], className: 'left-[6%] bottom-[8%] w-32 sm:w-40', delay: 0.5, drift: [10, -8] },
  { meme: memes[3], className: 'right-[5%] bottom-[10%] w-36 sm:w-44', delay: 0.65, drift: [-10, 12] },
]

const word = {
  hidden: { opacity: 0, y: 28, filter: 'blur(8px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)' },
}

export function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [0, 180])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section id="top" ref={ref} className="relative overflow-hidden pb-24 pt-36 sm:pt-44">
      <div className="pointer-events-none absolute inset-0 grid-bg mask-fade-b opacity-60" />
      <div className="pointer-events-none absolute left-1/2 top-0 -z-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-lime/20 blur-[140px]" />

      {/* floating meme cards */}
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
              opacity: { delay, duration: 0.8 },
              scale: { delay, duration: 0.8 },
              y: {
                delay,
                duration: 6 + i,
                repeat: Number.POSITIVE_INFINITY,
                repeatType: 'reverse',
                ease: 'easeInOut',
              },
            }}
            className={`pointer-events-auto absolute ${className}`}
          >
            <div className="opacity-90">
              <MemeNFTCard meme={meme} priority />
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        style={{ y }}
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-5 text-center"
      >
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-lime"
        >
          <ShieldCheck className="size-3.5" />
          On-chain meme archive
        </motion.span>

        <motion.h1
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.12, delayChildren: 0.1 }}
          className="text-balance text-5xl font-semibold leading-[0.95] tracking-tight sm:text-7xl"
        >
          <motion.span variants={word} className="block">
            The family of memes
          </motion.span>
          <motion.span variants={word} className="block">
            that <span className="text-lime text-glow">never forgets</span>.
          </motion.span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="mt-7 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          Neighborhood hashes the greatest crypto memes into front-ronte NFTs, secured forever
          on-chain. Stake <span className="font-mono text-foreground">$NBR</span>, govern the
          archive, and collect the culture that built Web3.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.7 }}
          className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
        >
          <GlowButton href="#archive">
            Explore the Archive
            <ArrowUpRight className="size-4" />
          </GlowButton>
          <GlowButton href="#tokenomics" variant="ghost">
            Stake $NBR
          </GlowButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-14 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 font-mono text-xs text-muted-foreground"
        >
          <span>
            <span className="text-foreground">12,480</span> memes archived
          </span>
          <span>
            <span className="text-foreground">$48.2M</span> $NBR staked
          </span>
          <span>
            <span className="text-foreground">31,904</span> neighbors
          </span>
        </motion.div>
      </motion.div>
    </section>
  )
}
