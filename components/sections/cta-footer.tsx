'use client'

import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { GlowButton } from '@/components/kit/glow-button'
import { LogoMark } from '@/components/kit/logo'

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
    <footer className="relative mt-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-3xl border border-lime/20 bg-gradient-to-b from-lime/10 to-white/[0.02] px-6 py-16 text-center sm:px-16 sm:py-24"
        >
          <div className="pointer-events-none absolute inset-0 grid-bg opacity-40" />
          <div className="pointer-events-none absolute left-1/2 top-0 size-72 -translate-x-1/2 rounded-full bg-lime/25 blur-[120px]" />
          <div className="relative">
            <h2 className="text-balance text-4xl font-semibold tracking-tight sm:text-6xl">
              Move into the <span className="text-lime text-glow">Neighborhood</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-muted-foreground">
              Preview the archive today. $NBR, staking, and live mints land with the Robinhood Chain
              launch — supply TBA.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <GlowButton href="#archive">
                Browse the Archive
                <ArrowUpRight className="size-4" />
              </GlowButton>
              <GlowButton href="#tokenomics" variant="ghost">
                About $NBR
              </GlowButton>
            </div>
          </div>
        </motion.div>

        <div className="grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <a href="#top" className="flex items-center gap-2.5">
              <LogoMark />
              <span className="text-base font-semibold tracking-tight">Neighborhood</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              The family of memes that never forgets. An on-chain archive coming to Robinhood Chain.
            </p>
            <div className="mt-6">
              <a
                href={X_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Neighborhood on X"
                className="inline-flex size-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-muted-foreground transition-colors hover:border-lime/50 hover:text-lime"
              >
                <XIcon className="size-4" />
              </a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([group, items]) => (
            <div key={group}>
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-lime/70">{group}</h3>
              <ul className="mt-4 space-y-3">
                {items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 py-8">
          <p className="font-mono text-xs leading-relaxed text-muted-foreground/70">
            $NBR is planned as a utility token for the Neighborhood protocol on Robinhood Chain.
            Nothing on this page is financial advice. No supply, allocation, or APR is published
            here. Digital assets are volatile and may lose all value. Memes are collected for cultural
            preservation. Do your own research.
          </p>
          <p className="mt-4 font-mono text-xs text-muted-foreground/50">
            © {new Date().getFullYear()} Neighborhood Protocol. Preview site — not a live dApp.
          </p>
        </div>
      </div>
    </footer>
  )
}
