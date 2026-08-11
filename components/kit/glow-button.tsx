'use client'

import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type GlowButtonProps = {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'ghost'
  className?: string
  'aria-label'?: string
}

export function GlowButton({
  children,
  href,
  onClick,
  variant = 'primary',
  className,
  ...rest
}: GlowButtonProps) {
  const base =
    'group relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-tight transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background'

  const variants = {
    primary:
      'bg-primary text-primary-foreground shadow-[0_0_30px_-4px_rgba(184,255,0,0.6)] hover:shadow-[0_0_45px_0px_rgba(184,255,0,0.75)]',
    ghost:
      'border border-white/15 bg-white/5 text-foreground backdrop-blur-xl hover:border-lime/50 hover:text-lime',
  }

  const content = (
    <motion.span
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      className={cn(base, variants[variant], className)}
    >
      {children}
    </motion.span>
  )

  if (href) {
    return (
      <a href={href} onClick={onClick} {...rest}>
        {content}
      </a>
    )
  }

  return (
    <button type="button" onClick={onClick} {...rest}>
      {content}
    </button>
  )
}
