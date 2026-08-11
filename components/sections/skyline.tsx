'use client'

import { motion } from 'motion/react'
import { SectionWrapper } from '@/components/kit/section-wrapper'

const houses = [
  { name: 'DOGE', height: 62, windows: 6, accent: 'bg-lime' },
  { name: 'PEPE', height: 88, windows: 9, accent: 'bg-hot' },
  { name: 'NYAN', height: 48, windows: 4, accent: 'bg-cyan' },
  { name: 'CHAD', height: 100, windows: 11, accent: 'bg-lime' },
  { name: 'WOJK', height: 54, windows: 5, accent: 'bg-hot' },
  { name: 'GM', height: 74, windows: 8, accent: 'bg-cyan' },
  { name: 'STONK', height: 40, windows: 3, accent: 'bg-lime' },
  { name: 'WAGMI', height: 68, windows: 7, accent: 'bg-hot' },
]

export function Skyline() {
  return (
    <SectionWrapper
      id="skyline"
      eyebrow="skyline · concept"
      title={<>Houses rise with belief</>}
      subtitle="Illustrative only. After launch, meme houses grow with $NBR staked on them — taller = louder neighbors."
    >
      <div className="relative overflow-hidden border-[3px] border-foreground bg-card p-6 pt-16 shadow-[8px_8px_0_0_#39e0ff] sm:p-10 sm:pt-20">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-2 rainbow-strip animate-rainbow" />

        <div className="relative flex h-[360px] items-end justify-center gap-2 sm:gap-3">
          {houses.map((house, i) => (
            <motion.div
              key={house.name}
              initial={{ height: 0, opacity: 0 }}
              whileInView={{ height: `${house.height}%`, opacity: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                delay: i * 0.08,
                duration: 0.9,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative flex w-full max-w-[76px] flex-col items-center justify-start border-[3px] border-b-0 border-foreground bg-background"
            >
              <div className="mt-3 grid w-full grid-cols-2 gap-1.5 px-2">
                {Array.from({ length: house.windows }).map((_, w) => (
                  <span
                    key={w}
                    className={`h-2 border border-foreground/40 ${house.accent} opacity-70 transition-opacity group-hover:opacity-100`}
                  />
                ))}
              </div>
              <div className="pointer-events-none absolute -top-12 flex flex-col items-center opacity-0 transition-opacity group-hover:opacity-100">
                <span className="border-[2px] border-foreground bg-lime px-2 py-1 font-mono text-[10px] font-bold text-background">
                  Stake TBA
                </span>
              </div>
              <span className="absolute -bottom-7 font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground group-hover:text-lime">
                {house.name}
              </span>
            </motion.div>
          ))}
        </div>
        <div className="mt-10 h-[3px] w-full bg-foreground" />
      </div>
    </SectionWrapper>
  )
}
