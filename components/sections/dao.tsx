'use client'

import { motion } from 'motion/react'
import { GlassCard } from '@/components/kit/glass-card'
import { GlowButton } from '@/components/kit/glow-button'
import { SectionWrapper, staggerContainer, staggerItem } from '@/components/kit/section-wrapper'
import { proposals } from '@/lib/data'

export function Dao() {
  return (
    <SectionWrapper
      id="dao"
      eyebrow="dao · preview only"
      title={<>The group chat decides</>}
      subtitle="Fake proposals for flavor. When $NBR launches, holders steer what gets a house key."
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className="mx-auto grid max-w-4xl gap-4"
      >
        {proposals.map((p) => (
          <motion.div key={p.id} variants={staggerItem}>
            <GlassCard className="p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-4">
                  <span className="mt-0.5 border-[2px] border-foreground bg-lime px-1.5 py-0.5 font-mono text-[10px] font-bold text-background">
                    {p.id}
                  </span>
                  <p className="max-w-md text-sm font-medium leading-snug">{p.title}</p>
                </div>
                <span className="inline-flex w-fit border-[2px] border-foreground bg-hot px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-background">
                  {p.status}
                </span>
              </div>
              <div className="mt-4">
                <div className="mb-1.5 flex justify-between font-mono text-xs font-bold text-muted-foreground">
                  <span>FOR</span>
                  <span className="text-lime">{p.for}%</span>
                </div>
                <div className="h-3 w-full overflow-hidden border-[2px] border-foreground bg-background">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${p.for}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full bg-lime"
                  />
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </motion.div>

      <div className="mt-10 flex justify-center">
        <GlowButton href="#tokenomics" variant="ghost">
          $NBR governance jobs
        </GlowButton>
      </div>
    </SectionWrapper>
  )
}
