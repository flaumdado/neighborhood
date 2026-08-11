'use client'

import { motion } from 'motion/react'
import { Boxes, Fingerprint, Coins, Network } from 'lucide-react'
import { GlassCard } from '@/components/kit/glass-card'
import { SectionWrapper, staggerContainer, staggerItem } from '@/components/kit/section-wrapper'
import { features } from '@/lib/data'

const icons = [Boxes, Fingerprint, Coins, Network]

export function Features() {
  return (
    <SectionWrapper
      id="features"
      eyebrow="How it works"
      title={<>Built to outlive the internet</>}
      subtitle="Four systems keep every meme provably original, permanently stored, and economically alive."
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {features.map((feature, i) => {
          const Icon = icons[i]
          return (
            <motion.div key={feature.title} variants={staggerItem}>
              <GlassCard glow className="h-full">
                <div className="flex size-11 items-center justify-center rounded-xl border border-lime/30 bg-lime/10 text-lime">
                  <Icon className="size-5" />
                </div>
                <p className="mt-5 font-mono text-[11px] uppercase tracking-wider text-lime/70">
                  {feature.tag}
                </p>
                <h3 className="mt-2 text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {feature.body}
                </p>
              </GlassCard>
            </motion.div>
          )
        })}
      </motion.div>
    </SectionWrapper>
  )
}
