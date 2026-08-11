'use client'

import { motion } from 'motion/react'
import { Lock, Vote, Gift } from 'lucide-react'
import { AnimatedCounter } from '@/components/kit/animated-counter'
import { GlassCard } from '@/components/kit/glass-card'
import { SectionWrapper, staggerContainer, staggerItem } from '@/components/kit/section-wrapper'
import { tokenomics } from '@/lib/data'

const icons = [Lock, Vote, Gift]

export function Tokenomics() {
  return (
    <SectionWrapper
      id="tokenomics"
      eyebrow="$NBR token"
      title={<>Stake. Vote. Reward.</>}
      subtitle="$NBR is the currency of the neighborhood — aligning collectors, creators and curators around one immutable archive."
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className="grid gap-5 md:grid-cols-3"
      >
        {tokenomics.map((item, i) => {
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
                <div className="mt-6 border-t border-white/10 pt-4">
                  <AnimatedCounter
                    value={item.stat}
                    decimals={item.stat % 1 !== 0 ? 1 : 0}
                    suffix={item.statSuffix}
                    className="font-mono text-3xl font-semibold text-lime text-glow"
                  />
                </div>
              </GlassCard>
            </motion.div>
          )
        })}
      </motion.div>
    </SectionWrapper>
  )
}
