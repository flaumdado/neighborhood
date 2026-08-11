'use client'

import Image from 'next/image'
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import type { PointerEvent } from 'react'
import type { Meme } from '@/lib/data'
import { cn } from '@/lib/utils'

const rarityColor: Record<Meme['rarity'], string> = {
  Genesis: 'text-lime border-lime/40 bg-lime/10',
  Legendary: 'text-lime/90 border-lime/25 bg-lime/5',
  Rare: 'text-foreground/80 border-white/15 bg-white/5',
  Classic: 'text-muted-foreground border-white/10 bg-white/5',
}

export function MemeNFTCard({
  meme,
  className,
  priority = false,
}: {
  meme: Meme
  className?: string
  priority?: boolean
}) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), {
    stiffness: 200,
    damping: 18,
  })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), {
    stiffness: 200,
    damping: 18,
  })

  function handleMove(e: PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  function handleLeave() {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className={cn(
        'group relative w-full rounded-2xl border border-white/10 bg-white/[0.04] p-3 backdrop-blur-xl transition-colors duration-300 hover:border-lime/40 hover:shadow-[0_0_60px_-16px_rgba(184,255,0,0.55)]',
        className,
      )}
    >
      <div className="relative aspect-square overflow-hidden rounded-xl border border-white/10 bg-black">
        <Image
          src={meme.image || '/placeholder.svg'}
          alt={`${meme.name} meme NFT artwork`}
          fill
          priority={priority}
          sizes="(max-width: 768px) 50vw, 300px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span
          className={cn(
            'absolute left-3 top-3 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider backdrop-blur-md',
            rarityColor[meme.rarity],
          )}
        >
          {meme.rarity}
        </span>
      </div>
      <div className="flex items-center justify-between px-2 pb-1 pt-4">
        <div>
          <p className="text-sm font-semibold leading-tight">{meme.name}</p>
          <p className="font-mono text-xs text-muted-foreground">${meme.ticker}</p>
        </div>
        <span className="font-mono text-xs text-lime/80">{meme.year}</span>
      </div>
      <div className="mt-2 flex items-center justify-between rounded-lg border border-white/5 bg-black/40 px-2.5 py-1.5">
        <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          hash
        </span>
        <span className="font-mono text-[11px] text-foreground/70">{meme.hash}</span>
      </div>
    </motion.div>
  )
}
