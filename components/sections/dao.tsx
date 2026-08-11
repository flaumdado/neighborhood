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
      eyebrow="Governance · preview"
      title={<>The DAO decides what stays</>}
      subtitle="Example proposals — not live votes. When $NBR launches on Robinhood Chain, holders will steer what joins the archive."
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
                  <span className="mt-0.5 font-mono text-xs text-lime">{p.id}</span>
                  <p className="max-w-md text-sm font-medium leading-snug">{p.title}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span
                    className={`rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider ${
                      p.status === 'Preview'
                        ? 'border-lime/40 bg-lime/10 text-lime'
                        : 'border-white/15 bg-white/5 text-muted-foreground'
                    }`}
                  >
                    {p.status}
                  </span>
                </div>
              </div>
              <div className="mt-4">
                <div className="mb-1.5 flex justify-between font-mono text-xs text-muted-foreground">
                  <span>For</span>
                  <span className="text-lime">{p.for}%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${p.for}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full rounded-full bg-lime shadow-[0_0_10px_rgba(184,255,0,0.7)]"
                  />
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </motion.div>

      <div className="mt-10 flex justify-center">
        <GlowButton href="#tokenomics" variant="ghost">
          About $NBR governance
        </GlowButton>
      </div>
    </SectionWrapper>
  )
}
