'use client'

import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { SectionWrapper } from '@/components/kit/section-wrapper'
import { timeline } from '@/lib/data'

export function Timeline() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 70%', 'end 70%'],
  })
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <SectionWrapper
      id="tree"
      eyebrow="Family tree"
      title={<>Every meme has ancestors</>}
      subtitle="Trace the bloodline of internet culture — a living genealogy drawn block by block."
    >
      <div ref={ref} className="relative mx-auto max-w-3xl">
        {/* base line */}
        <div className="absolute left-4 top-2 h-full w-px bg-white/10 sm:left-1/2" />
        {/* drawing line */}
        <motion.div
          style={{ scaleY }}
          className="absolute left-4 top-2 h-full w-px origin-top bg-lime shadow-[0_0_12px_2px_rgba(184,255,0,0.6)] sm:left-1/2"
        />

        <div className="flex flex-col gap-12">
          {timeline.map((node, i) => {
            const isLeft = i % 2 === 0
            return (
              <motion.div
                key={node.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className={`relative flex flex-col pl-12 sm:w-1/2 sm:pl-0 ${
                  isLeft ? 'sm:self-start sm:pr-12 sm:text-right' : 'sm:self-end sm:pl-12'
                }`}
              >
                <span
                  className={`absolute top-1 z-10 flex size-8 items-center justify-center rounded-full border border-lime/50 bg-black text-lime shadow-[0_0_16px_-2px_rgba(184,255,0,0.7)] left-0 sm:left-auto ${
                    isLeft ? 'sm:-right-4' : 'sm:-left-4'
                  }`}
                >
                  <span className="size-2 rounded-full bg-lime" />
                </span>
                <span className="font-mono text-sm text-lime">{node.year}</span>
                <h3 className="mt-1 text-xl font-semibold">{node.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{node.body}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </SectionWrapper>
  )
}
