'use client'

import { motion } from 'motion/react'
import { MemeNFTCard } from '@/components/meme-nft-card'
import { SectionWrapper, staggerContainer, staggerItem } from '@/components/kit/section-wrapper'
import { memes } from '@/lib/data'

export function Archive() {
  return (
    <SectionWrapper
      id="archive"
      eyebrow="The archive"
      title={<>Relics of the neighborhood</>}
      subtitle="Each card is a hashed, front-ronte NFT — one-of-one proof that a meme happened, and who made it first."
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3"
      >
        {memes.map((meme) => (
          <motion.div key={meme.ticker} variants={staggerItem}>
            <MemeNFTCard meme={meme} />
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  )
}
