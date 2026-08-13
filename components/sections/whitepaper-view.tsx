'use client'

import Link from 'next/link'
import { motion } from 'motion/react'
import { ArrowLeft } from 'lucide-react'
import { Navbar } from '@/components/sections/navbar'
import { GlowButton } from '@/components/kit/glow-button'
import { whitepaperBlocks, whitepaperIntro } from '@/lib/whitepaper'
import { X_URL, XIcon } from '@/lib/socials'
import { cn } from '@/lib/utils'

const stampBg = {
  lime: 'bg-lime text-background',
  hot: 'bg-hot text-background',
  cyan: 'bg-cyan text-background',
} as const

export function WhitepaperView() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-background">
      <Navbar />

      <div className="mx-auto max-w-3xl px-5 pb-24 pt-28 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground transition-colors hover:text-lime"
          >
            <ArrowLeft className="size-3.5" />
            Back to the block
          </Link>
        </motion.div>

        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="relative mb-14 border-[3px] border-foreground bg-card p-6 shadow-[8px_8px_0_0_#ff4ecd] sm:p-10"
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-2 rainbow-strip animate-rainbow" />
          <p className="mb-5 inline-block -rotate-2 border-[3px] border-foreground bg-hot px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-background">
            {whitepaperIntro.eyebrow}
          </p>
          <p className="font-display text-stamp mb-2 text-2xl text-lime text-glow sm:text-3xl">
            {whitepaperIntro.title}
          </p>
          <h1 className="font-display text-stamp text-balance text-4xl leading-[0.95] sm:text-6xl">
            The paper that{' '}
            <span className="text-hot">remembers</span>
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            {whitepaperIntro.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <GlowButton href={X_URL}>
              <XIcon className="size-4" />
              Follow on X
            </GlowButton>
            <GlowButton href="/#archive" variant="ghost">
              Peek the archive
            </GlowButton>
          </div>
        </motion.header>

        <div className="space-y-6">
          {whitepaperBlocks.map((block, i) => (
            <motion.article
              key={block.title}
              initial={{ opacity: 0, y: 24, rotate: i % 2 === 0 ? -0.6 : 0.6 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ type: 'spring', stiffness: 160, damping: 18 }}
              className="border-[3px] border-foreground bg-card p-5 shadow-[6px_6px_0_0_#b8ff00] sm:p-7"
            >
              {block.stamp ? (
                <p
                  className={cn(
                    'mb-4 inline-block -rotate-2 border-[3px] border-foreground px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest',
                    stampBg[block.stampColor ?? 'lime'],
                  )}
                >
                  {block.stamp}
                </p>
              ) : null}
              <h2 className="font-display text-stamp text-2xl uppercase leading-none sm:text-3xl">
                {block.title}
              </h2>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {block.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              {block.bullets?.length ? (
                <ul className="mt-5 space-y-2 font-mono text-xs font-bold sm:text-sm">
                  {block.bullets.map((line) => (
                    <li key={line} className="flex items-start gap-3 text-foreground">
                      <span className="mt-1 size-2.5 shrink-0 border-[2px] border-foreground bg-lime" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 border-[3px] border-foreground bg-background p-6 text-center shadow-[8px_8px_0_0_#39e0ff] sm:p-8"
        >
          <p className="font-display text-stamp text-3xl uppercase sm:text-4xl">
            Move in. <span className="text-hot">Don’t</span>{' '}
            <span className="text-cyan">forget.</span>
          </p>
          <p className="mt-3 font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground">
            Robinhood Chain · $NBR TBA · not financial advice
          </p>
          <div className="mt-6 flex justify-center">
            <GlowButton href="/">
              Back to Neighborhood
            </GlowButton>
          </div>
        </motion.div>
      </div>
    </main>
  )
}
