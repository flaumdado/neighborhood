'use client'

import { motion } from 'motion/react'
import { Lock, Vote, Gift } from 'lucide-react'
import { GlassCard } from '@/components/kit/glass-card'
import { SectionWrapper, staggerContainer, staggerItem } from '@/components/kit/section-wrapper'
import { tokenUtility } from '@/lib/data'

const icons = [Lock, Vote, Gift]

export function Tokenomics() {
  return (
    <SectionWrapper
      id="tokenomics"
      eyebrow="$NBR · Robinhood Chain"
      title={<>Utility first. Numbers later.</>}
      subtitle="Supply, allocation, and rewards publish with the $NBR launch. Until then — only what the token is for."
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className="grid gap-5 md:grid-cols-3"
      >
        {tokenUtility.map((item, i) => {
          const Icon = icons[i]
          return (
            <motion.div key={item.title} variants={staggerItem}>
              <GlassCard glow className="flex h-full flex-col">
                <div className="flex items-center gap-3">
                  <div className="flex size-11 items-center justify-center rounded-xl border border-lime/30 bg-lime/10 text-lime">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </GlassCard>
            </motion.div>
          )
        })}
      </motion.div>
      <p className="mx-auto mt-8 max-w-2xl text-center font-mono text-xs leading-relaxed text-muted-foreground/80">
        No circulating supply, APR, or allocation is published here. Do your own research when numbers
        drop.
      </p>
    </SectionWrapper>
  )
}
