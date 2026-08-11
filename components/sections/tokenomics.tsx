'use client'

import { motion } from 'motion/react'
import { Lock, Vote, Gift } from 'lucide-react'
import { GlassCard } from '@/components/kit/glass-card'
import { SectionWrapper, staggerContainer, staggerItem } from '@/components/kit/section-wrapper'
import { tokenUtility } from '@/lib/data'

const icons = [Lock, Vote, Gift]
const stamps = ['bg-lime', 'bg-hot', 'bg-cyan']

export function Tokenomics() {
  return (
    <SectionWrapper
      id="tokenomics"
      eyebrow="$NBR · still useful"
      title={<>Three jobs. Zero fake APRs.</>}
      subtitle="Utility stays. Spreadsheet cosplay goes. Supply and rewards publish at launch on Robinhood Chain."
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
                  <div
                    className={`flex size-11 items-center justify-center border-[3px] border-foreground text-background ${stamps[i]}`}
                  >
                    <Icon className="size-5" />
                  </div>
                  <h3 className="font-display text-xl uppercase">{item.title}</h3>
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </GlassCard>
            </motion.div>
          )
        })}
      </motion.div>
      <p className="mx-auto mt-8 max-w-2xl border-[3px] border-dashed border-foreground/40 bg-card/60 px-4 py-3 text-center font-mono text-xs leading-relaxed text-muted-foreground">
        No circulating supply, APR, or allocation on this page. DYOR when the numbers drop.
      </p>
    </SectionWrapper>
  )
}
