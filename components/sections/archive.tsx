'use client'

import { motion } from 'motion/react'
import { MemeNFTCard } from '@/components/meme-nft-card'
import { SectionWrapper, staggerContainer, staggerItem } from '@/components/kit/section-wrapper'
import { memes } from '@/lib/data'

export function Archive() {
  return (
    <SectionWrapper
      id="archive"
      eyebrow="the archive"
      title={<>Meet the roommates</>}
      subtitle="Preview relics. Each sticker is a stand-in for a hashed, Ronte-checked neighbor. Real mints land on Robinhood Chain."
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        className="grid grid-cols-2 gap-5 sm:gap-6 lg:grid-cols-3"
      >
        {memes.map((meme, i) => (
          <motion.div
            key={meme.ticker}
            variants={staggerItem}
            className={i % 2 === 0 ? 'lg:rotate-[-1.5deg]' : 'lg:rotate-[1.5deg]'}
          >
            <MemeNFTCard meme={meme} />
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  )
}
