'use client'

import { motion } from 'motion/react'
import { JoinWaitlist } from '@/components/join-waitlist'
import { GlowButton } from '@/components/kit/glow-button'
import { Wave0WaitlistProvider } from '@/lib/waitlist/waitlist-context'
import { IS_TESTNET } from '@/lib/chain'
import { WAITLIST_OPEN } from '@/lib/waitlist/config'

const steps = [
  {
    n: '01',
    title: 'Connect',
    body: 'Wallet on Robinhood Chain. Browse houses anytime — connect does not mint.',
  },
  {
    n: '02',
    title: 'Join Wave 0',
    body: 'Reserve one of 100 waitlist spots. Sign once — progress is live.',
  },
  {
    n: '03',
    title: 'We open mint',
    body: 'Allowlist sync + mint window. Only waitlisted wallets can claim.',
  },
  {
    n: '04',
    title: 'Claim → shelf',
    body: 'Pick a house, mint a relic, see it in your cabinet.',
  },
]

export function Wave0Roadmap() {
  return (
    <section id="wave0" className="relative px-5 py-20 sm:px-8 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-foreground/20" />
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl"
        >
          <p className="mb-4 inline-block -rotate-2 border-[3px] border-foreground bg-hot px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-background">
            roadmap · wave 0
          </p>
          <h2 className="font-display text-stamp text-4xl uppercase leading-none sm:text-5xl">
            Settlement <span className="text-lime">first</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Wave 0 is the early neighborhood drop: free allowlist mint (gas only), limited houses,
            no $NBR gate yet. Later waves add new houses and token utility.
          </p>
          <p className="mt-2 font-mono text-xs font-bold uppercase text-cyan">
            Live on {IS_TESTNET ? 'testnet' : 'mainnet'} ·{' '}
            {WAITLIST_OPEN ? 'waitlist open' : 'houses settling provenance'}
          </p>
        </motion.div>

        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <motion.li
              key={step.n}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.06, duration: 0.45 }}
              className="border-[3px] border-foreground bg-card p-4 shadow-[4px_4px_0_0_#09060d]"
            >
              <p className="font-mono text-[11px] font-bold text-lime">{step.n}</p>
              <p className="mt-2 font-display text-lg uppercase leading-none">{step.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
            </motion.li>
          ))}
        </ol>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="mt-10"
        >
          <Wave0WaitlistProvider>
            <JoinWaitlist />
          </Wave0WaitlistProvider>
          <div className="mt-5 flex flex-wrap gap-3">
            <GlowButton href="/inventory">Open cabinet · claim houses</GlowButton>
            <GlowButton href="/whitepaper" variant="ghost">
              Read the paper
            </GlowButton>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
