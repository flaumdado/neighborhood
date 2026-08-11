'use client'

import Image from 'next/image'
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import type { PointerEvent } from 'react'
import type { Meme } from '@/lib/data'
import { cn } from '@/lib/utils'

const rarityColor: Record<Meme['rarity'], string> = {
  Genesis: 'bg-lime text-background',
  Legendary: 'bg-hot text-background',
  Rare: 'bg-cyan text-background',
  Classic: 'bg-foreground text-background',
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

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), {
    stiffness: 200,
    damping: 18,
  })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), {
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
      whileHover={{ rotate: -2, y: -4 }}
      className={cn(
        'group relative w-full border-[3px] border-foreground bg-card p-2.5 shadow-[6px_6px_0_0_#09060d] transition-shadow hover:shadow-[8px_8px_0_0_#b8ff00]',
        className,
      )}
    >
      <div className="relative aspect-square overflow-hidden border-[3px] border-foreground bg-black">
        <Image
          src={meme.image || '/placeholder.svg'}
          alt={`${meme.name} meme NFT artwork`}
          fill
          priority={priority}
          sizes="(max-width: 768px) 50vw, 300px"
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <span
          className={cn(
            'absolute left-2 top-2 border-[2px] border-foreground px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider',
            rarityColor[meme.rarity],
          )}
        >
          {meme.rarity}
        </span>
      </div>
      <div className="flex items-center justify-between px-1 pb-1 pt-3">
        <div>
          <p className="font-display text-sm uppercase leading-tight">{meme.name}</p>
          <p className="font-mono text-xs font-bold text-muted-foreground">${meme.ticker}</p>
        </div>
        <span className="border-[2px] border-foreground bg-lime px-1.5 py-0.5 font-mono text-[10px] font-bold text-background">
          {meme.year}
        </span>
      </div>
      <div className="mt-1.5 flex items-center justify-between border-[2px] border-foreground bg-background px-2 py-1">
        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-hot">
          hash
        </span>
        <span className="font-mono text-[11px] text-foreground/80">{meme.hash}</span>
      </div>
    </motion.div>
  )
}
