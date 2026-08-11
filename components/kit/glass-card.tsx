'use client'

import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type GlassCardProps = {
  children: ReactNode
  className?: string
  glow?: boolean
}

export function GlassCard({ children, className, glow = false }: GlassCardProps) {
  return (
    <motion.div
      whileHover={{ y: -6, rotate: -1.25 }}
      transition={{ type: 'spring', stiffness: 320, damping: 18 }}
      className={cn(
        'relative overflow-hidden border-[3px] border-foreground bg-card p-5',
        glow ? 'sticker' : 'shadow-[5px_5px_0_0_#09060d]',
        className,
      )}
    >
      {children}
    </motion.div>
  )
}
