'use client'

import { motion } from 'motion/react'
import { GitBranch, Send, MessageCircle, ArrowUpRight } from 'lucide-react'
import { GlowButton } from '@/components/kit/glow-button'

const socials = [
  { label: 'Twitter', href: '#', icon: Send },
  { label: 'Discord', href: '#', icon: MessageCircle },
  { label: 'GitHub', href: '#', icon: GitBranch },
]

const footerLinks = {
  Protocol: ['Archive', 'Ronte Packs', 'Family Tree', 'Docs'],
  Token: ['Stake $NBR', 'Tokenomics', 'Governance', 'Audit'],
  Community: ['Twitter', 'Discord', 'Blog', 'Brand Kit'],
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
              Claim your first neighbor, stake $NBR, and help preserve the memes that made the
              internet. The family is waiting.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <GlowButton href="#top">
                Connect Wallet
                <ArrowUpRight className="size-4" />
              </GlowButton>
              <GlowButton href="#archive" variant="ghost">
                Browse the Archive
              </GlowButton>
            </div>
          </div>
        </motion.div>

        <div className="grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <a href="#top" className="flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-[0_0_20px_-2px_rgba(184,255,0,0.7)]">
                <span aria-hidden className="text-base font-black leading-none">
                  N
                </span>
              </span>
              <span className="text-base font-semibold tracking-tight">Neighborhood</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              The family of memes that never forgets. An on-chain archive of internet culture.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex size-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-muted-foreground transition-colors hover:border-lime/50 hover:text-lime"
                >
                  <s.icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([group, items]) => (
            <div key={group}>
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-lime/70">{group}</h3>
              <ul className="mt-4 space-y-3">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 py-8">
          <p className="font-mono text-xs leading-relaxed text-muted-foreground/70">
            $NBR is a utility token for the Neighborhood protocol. Nothing on this page is financial
            advice. Digital assets are volatile and may lose all value. Memes are collected for
            cultural preservation. Do your own research.
          </p>
          <p className="mt-4 font-mono text-xs text-muted-foreground/50">
            © {new Date().getFullYear()} Neighborhood Protocol. All memes preserved on-chain.
          </p>
        </div>
      </div>
    </footer>
  )
}
