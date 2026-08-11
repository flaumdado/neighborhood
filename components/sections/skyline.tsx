'use client'

import { motion } from 'motion/react'
import { SectionWrapper } from '@/components/kit/section-wrapper'

const houses = [
  { name: 'DOGE', height: 62, stake: '9.2M', windows: 6 },
  { name: 'PEPE', height: 88, stake: '14.1M', windows: 9 },
  { name: 'NYAN', height: 48, stake: '5.8M', windows: 4 },
  { name: 'CHAD', height: 100, stake: '18.4M', windows: 11 },
  { name: 'WOJK', height: 54, stake: '6.9M', windows: 5 },
  { name: 'GM', height: 74, stake: '11.3M', windows: 8 },
  { name: 'STONK', height: 40, stake: '4.1M', windows: 3 },
  { name: 'WAGMI', height: 68, stake: '10.0M', windows: 7 },
]

export function Skyline() {
  return (
    <SectionWrapper
      id="skyline"
      eyebrow="The neighborhood"
      title={<>A skyline built from staked memes</>}
      subtitle="Every meme house rises with the $NBR staked against it. The more the neighborhood believes, the taller it grows."
    >
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.03] to-transparent p-6 pt-16 sm:p-10 sm:pt-20">
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-40" />
        <div className="pointer-events-none absolute bottom-0 left-1/2 h-40 w-2/3 -translate-x-1/2 rounded-full bg-lime/15 blur-[80px]" />

        <div className="relative flex h-[360px] items-end justify-center gap-2 sm:gap-4">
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
              className="group relative flex w-full max-w-[76px] flex-col items-center justify-start rounded-t-lg border border-white/10 border-b-0 bg-white/[0.04] backdrop-blur-sm transition-colors hover:border-lime/50 hover:bg-lime/5"
            >
              {/* windows */}
              <div className="mt-3 grid w-full grid-cols-2 gap-1.5 px-2">
                {Array.from({ length: house.windows }).map((_, w) => (
                  <span
                    key={w}
                    className="h-2 rounded-[2px] bg-lime/30 transition-colors group-hover:bg-lime group-hover:shadow-[0_0_6px_rgba(184,255,0,0.8)]"
                  />
                ))}
              </div>
              {/* label */}
              <div className="pointer-events-none absolute -top-14 flex flex-col items-center opacity-0 transition-opacity group-hover:opacity-100">
                <span className="rounded-md border border-lime/30 bg-black/80 px-2 py-1 font-mono text-[10px] text-lime backdrop-blur">
                  {house.stake} $NBR
                </span>
              </div>
              <span className="absolute -bottom-7 font-mono text-[10px] uppercase tracking-wider text-muted-foreground group-hover:text-lime">
                {house.name}
              </span>
            </motion.div>
          ))}
        </div>
        <div className="mt-10 h-px w-full bg-gradient-to-r from-transparent via-lime/40 to-transparent" />
      </div>
    </SectionWrapper>
  )
}
