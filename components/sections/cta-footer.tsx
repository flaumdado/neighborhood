'use client'

import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { GlowButton } from '@/components/kit/glow-button'

const X_URL = 'https://x.com/neighborhood_cd'

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.227-8.66L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
    </svg>
  )
}

const footerLinks = {
  Protocol: [
    { label: 'Archive', href: '#archive' },
    { label: 'Ronte Packs', href: '#ronte' },
    { label: 'Family Tree', href: '#tree' },
  ],
  Token: [
    { label: 'About $NBR', href: '#tokenomics' },
    { label: 'Governance preview', href: '#dao' },
    { label: 'Skyline', href: '#skyline' },
  ],
}

export function CtaFooter() {
  return (
    <footer className="relative mt-8">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden border-[3px] border-foreground bg-card px-6 py-16 text-center shadow-[10px_10px_0_0_#ff4ecd] sm:px-16 sm:py-20"
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-2.5 rainbow-strip animate-rainbow" />
          <div className="relative">
            <p className="mb-4 inline-block -rotate-2 border-[3px] border-foreground bg-lime px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-background">
              doors open soon
            </p>
            <h2 className="font-display text-stamp text-balance text-4xl leading-[0.95] sm:text-6xl">
              Move into the{' '}
              <span className="text-hot">Neigh</span>
              <span className="text-cyan">bor</span>
              <span className="text-lime">hood</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-muted-foreground">
              Preview the archive today. $NBR, staking, and live mints land with Robinhood Chain —
              supply TBA. Bring snacks.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <GlowButton href="#archive">
                Browse the Archive
                <ArrowUpRight className="size-4" />
              </GlowButton>
              <GlowButton href="#tokenomics" variant="ghost">
                What $NBR does
              </GlowButton>
            </div>
          </div>
        </motion.div>

        <div className="grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <a href="#top" className="font-display text-base uppercase tracking-wide">
              Neighborhood
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              The family of memes that never forgets. Coming to Robinhood Chain.
            </p>
            <div className="mt-6">
              <a
                href={X_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Neighborhood on X"
                className="inline-flex size-10 items-center justify-center border-[3px] border-foreground bg-card text-foreground shadow-[4px_4px_0_0_#b8ff00] transition-transform hover:-translate-y-0.5"
              >
                <XIcon className="size-4" />
              </a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([group, items]) => (
            <div key={group}>
              <h3 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-hot">
                {group}
              </h3>
              <ul className="mt-4 space-y-3">
                {items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-lime"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t-[3px] border-foreground py-8">
          <p className="font-mono text-xs leading-relaxed text-muted-foreground/80">
            $NBR is planned as utility for Neighborhood on Robinhood Chain. Not financial advice. No
            supply, allocation, or APR here. Assets can go to zero. Memes are for culture. DYOR.
          </p>
          <p className="mt-4 font-mono text-xs text-muted-foreground/50">
            © {new Date().getFullYear()} Neighborhood. Preview site — not a live dApp.
          </p>
        </div>
      </div>
    </footer>
  )
}
