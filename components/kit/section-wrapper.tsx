'use client'

import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type SectionWrapperProps = {
  children: ReactNode
  id?: string
  className?: string
  eyebrow?: string
  title?: ReactNode
  subtitle?: string
}

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring' as const, stiffness: 120, damping: 18 },
  },
}

export function SectionWrapper({
  children,
  id,
  className,
  eyebrow,
  title,
  subtitle,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={cn('relative mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 lg:py-32', className)}
    >
      {(eyebrow || title || subtitle) && (
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          {eyebrow && (
            <motion.p
              variants={item}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-lime"
            >
              {eyebrow}
            </motion.p>
          )}
          {title && (
            <motion.h2
              variants={item}
              className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl"
            >
              {title}
            </motion.h2>
          )}
          {subtitle && (
            <motion.p
              variants={item}
              className="mt-5 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              {subtitle}
            </motion.p>
          )}
        </motion.div>
      )}
      {children}
    </section>
  )
}

export { container as staggerContainer, item as staggerItem }
