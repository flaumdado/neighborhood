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
    transition: { staggerChildren: 0.1, delayChildren: 0.04 },
  },
}

const item = {
  hidden: { opacity: 0, y: 20, rotate: -1 },
  show: {
    opacity: 1,
    y: 0,
    rotate: 0,
    transition: { type: 'spring' as const, stiffness: 160, damping: 16 },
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
      className={cn('relative mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:py-28', className)}
    >
      {(eyebrow || title || subtitle) && (
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          {eyebrow && (
            <motion.p
              variants={item}
              className="mb-5 inline-block -rotate-2 border-[3px] border-foreground bg-hot px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-background"
            >
              {eyebrow}
            </motion.p>
          )}
          {title && (
            <motion.h2
              variants={item}
              className="font-display text-stamp text-balance text-4xl leading-[0.95] sm:text-5xl lg:text-6xl"
            >
              {title}
            </motion.h2>
          )}
          {subtitle && (
            <motion.p
              variants={item}
              className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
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
