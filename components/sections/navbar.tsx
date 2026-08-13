'use client'

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { X_URL, XIcon } from '@/lib/socials'
import { WalletBalance, WalletButton } from '@/components/wallet-button'
import { NetworkBadge } from '@/components/network-badge'

const links = [
  { label: 'Wave 0', href: '/#wave0' },
  { label: 'Houses', href: '/inventory' },
  { label: 'Paper', href: '/whitepaper' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 24)
  })

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
    >
      <nav
        className={cn(
          'flex w-full max-w-6xl items-center justify-between border-[3px] border-foreground px-4 py-2.5 transition-all duration-300 sm:px-5',
          scrolled
            ? 'bg-background/95 shadow-[5px_5px_0_0_#b8ff00]'
            : 'bg-background/80 shadow-[5px_5px_0_0_#ff4ecd]',
        )}
      >
        <div className="flex items-center gap-2">
          <a href="/" className="font-display text-base uppercase tracking-wide" aria-label="Neighborhood home">
            Neighborhood
          </a>
          <NetworkBadge />
        </div>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-2 font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground transition-colors hover:text-lime"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <WalletBalance />
          <div className="hidden sm:block">
            <WalletButton />
          </div>
          <a
            href={X_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Neighborhood on X"
            className="hidden size-9 items-center justify-center border-[3px] border-foreground bg-card text-foreground shadow-[3px_3px_0_0_#39e0ff] md:inline-flex"
          >
            <XIcon className="size-3.5" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="flex size-9 items-center justify-center border-[3px] border-foreground bg-card text-foreground md:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute left-4 right-4 top-20 border-[3px] border-foreground bg-background p-4 shadow-[6px_6px_0_0_#39e0ff] md:hidden"
          >
            <div className="flex flex-col gap-1">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="px-3 py-3 font-mono text-sm font-bold uppercase tracking-wider text-muted-foreground hover:bg-lime hover:text-background"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-3 flex flex-col gap-2">
                <WalletBalance className="!inline-flex w-full justify-center" />
                <WalletButton className="w-full [&_button]:w-full" />
                <a
                  href={X_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 border-[3px] border-foreground bg-card px-4 py-2 font-display text-xs uppercase tracking-wide"
                >
                  <XIcon className="size-4" />
                  Follow on X
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
