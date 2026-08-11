'use client'

import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { SectionWrapper } from '@/components/kit/section-wrapper'
import { timeline } from '@/lib/data'
import { cn } from '@/lib/utils'

const stamps = ['bg-lime', 'bg-hot', 'bg-cyan', 'bg-lime', 'bg-hot'] as const

export function Timeline() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 75%', 'end 60%'],
  })
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <SectionWrapper
      id="tree"
      eyebrow="family tree"
      title={<>Every meme has ancestors</>}
      subtitle="Bloodline of internet culture — drawn block by block, neighbor by neighbor."
    >
      <div ref={ref} className="relative mx-auto max-w-2xl">
        <div className="absolute bottom-4 left-[1.15rem] top-4 w-[3px] bg-foreground/20 sm:left-1/2 sm:-translate-x-1/2" />
        <motion.div
          style={{ scaleY }}
          className="absolute bottom-4 left-[1.15rem] top-4 w-[3px] origin-top bg-lime sm:left-1/2 sm:-translate-x-1/2"
        />

        <div className="flex flex-col gap-10 sm:gap-14">
          {timeline.map((node, i) => {
            const isLeft = i % 2 === 0
            const stamp = stamps[i % stamps.length]

            return (
              <motion.div
                key={node.year}
                initial={{ opacity: 0, y: 28, rotate: isLeft ? -2 : 2 }}
                whileInView={{ opacity: 1, y: 0, rotate: isLeft ? -1.5 : 1.5 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ type: 'spring', stiffness: 160, damping: 18 }}
                className={cn(
                  'relative pl-14 sm:w-[calc(50%-1.5rem)] sm:pl-0',
                  isLeft ? 'sm:self-start sm:pr-0' : 'sm:self-end',
                )}
              >
                {/* node on the rail */}
                <span
                  className={cn(
                    'absolute left-0 top-5 z-10 flex size-9 items-center justify-center border-[3px] border-foreground bg-background sm:top-6',
                    isLeft
                      ? 'sm:left-auto sm:right-0 sm:translate-x-1/2'
                      : 'sm:left-0 sm:-translate-x-1/2',
                    stamp,
                  )}
                  aria-hidden
                >
                  <span className="size-2.5 bg-background" />
                </span>

                <article
                  className={cn(
                    'border-[3px] border-foreground bg-card p-5 shadow-[6px_6px_0_0_#09060d]',
                    i % 3 === 0 && 'shadow-[6px_6px_0_0_#b8ff00]',
                    i % 3 === 1 && 'shadow-[6px_6px_0_0_#ff4ecd]',
                    i % 3 === 2 && 'shadow-[6px_6px_0_0_#39e0ff]',
                  )}
                >
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span
                      className={cn(
                        'border-[2px] border-foreground px-2 py-1 font-mono text-xs font-bold text-background',
                        stamp,
                      )}
                    >
                      {node.year}
                    </span>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                      era {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="font-display text-xl uppercase leading-tight tracking-tight text-foreground">
                    {node.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{node.body}</p>
                </article>
              </motion.div>
            )
          })}
        </div>
      </div>
    </SectionWrapper>
  )
}
