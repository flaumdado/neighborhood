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
  external?: boolean
}

export function GlowButton({
  children,
  href,
  onClick,
  variant = 'primary',
  className,
  external = false,
  ...rest
}: GlowButtonProps) {
  const base =
    'group relative inline-flex items-center justify-center gap-2 border-[3px] border-foreground px-6 py-3 font-display text-sm uppercase tracking-wide transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-background'

  const variants = {
    primary:
      'bg-primary text-primary-foreground shadow-[5px_5px_0_0_#ff4ecd] hover:-translate-y-0.5 hover:shadow-[7px_7px_0_0_#ff4ecd]',
    ghost:
      'bg-background text-foreground shadow-[5px_5px_0_0_#39e0ff] hover:-translate-y-0.5 hover:shadow-[7px_7px_0_0_#39e0ff]',
  }

  const content = (
    <motion.span
      whileTap={{ scale: 0.96, x: 2, y: 2 }}
      transition={{ type: 'spring', stiffness: 500, damping: 22 }}
      className={cn(base, variants[variant], className)}
    >
      {children}
    </motion.span>
  )

  if (href) {
    const isExternal = external || /^https?:\/\//.test(href)
    return (
      <a
        href={href}
        onClick={onClick}
        {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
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
