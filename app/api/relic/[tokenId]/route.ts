import { NextResponse } from 'next/server'
import { createPublicClient, http, isAddress } from 'viem'
import { houses } from '@/lib/houses'
import { houseIdBytes, indexToRarity } from '@/lib/relic-ids'
import { robinhoodChain, IS_TESTNET } from '@/lib/chain'
import { relicNftAbi } from '@/lib/contracts/abis'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

function siteOrigin() {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '')
  if (fromEnv) return fromEnv
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`
  return 'https://www.neighborhood.cards'
}

function absoluteAsset(path: string) {
  if (path.startsWith('http')) return path
  return `${siteOrigin()}${path.startsWith('/') ? path : `/${path}`}`
}

export async function GET(
  _req: Request,
  ctx: { params: Promise<{ tokenId: string }> },
) {
  const { tokenId: raw } = await ctx.params
  if (!/^\d+$/.test(raw)) {
    return NextResponse.json({ error: 'Invalid token id' }, { status: 400 })
  }
  const tokenId = BigInt(raw)

  const relic = process.env.NEXT_PUBLIC_RELIC_NFT_ADDRESS?.trim()
  if (!relic || !isAddress(relic)) {
    return NextResponse.json({ error: 'Relic contract not configured' }, { status: 503 })
  }

  const client = createPublicClient({
    chain: robinhoodChain,
    transport: http(robinhoodChain.rpcUrls.default.http[0]),
  })

  let owner: `0x${string}`
  try {
    owner = await client.readContract({
      address: relic,
      abi: relicNftAbi,
      functionName: 'ownerOf',
      args: [tokenId],
    })
  } catch {
    return NextResponse.json({ error: 'Token not found' }, { status: 404 })
  }

  const [houseBytes, rarityIdx] = await Promise.all([
    client.readContract({
      address: relic,
      abi: relicNftAbi,
      functionName: 'tokenHouse',
      args: [tokenId],
    }),
    client.readContract({
      address: relic,
      abi: relicNftAbi,
      functionName: 'tokenRarity',
      args: [tokenId],
    }),
  ])

  const house = houses.find((h) => houseIdBytes(h.id) === houseBytes)
  const rarity =
    typeof rarityIdx === 'number' ? indexToRarity[rarityIdx] ?? 'Classic' : 'Classic'
  const name = house ? `${house.name} #${raw}` : `Neighborhood Relic #${raw}`
  const image = absoluteAsset(house?.image ?? '/icon.svg')
  const description = house
    ? `${house.blurb} Wave 0 relic on Robinhood Chain${IS_TESTNET ? ' Testnet' : ''}.`
    : `Neighborhood relic #${raw}.`

  return NextResponse.json(
    {
      name,
      description,
      image,
      external_url: `${siteOrigin()}/inventory`,
      attributes: [
        { trait_type: 'House', value: house?.ticker ?? 'UNKNOWN' },
        { trait_type: 'Rarity', value: rarity },
        { trait_type: 'Year', value: house?.year ?? '—' },
        { trait_type: 'Wave', value: '0' },
      ],
      neighborhood: {
        houseId: house?.id ?? null,
        owner,
        tokenId: raw,
        network: IS_TESTNET ? 'testnet' : 'mainnet',
      },
    },
    {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
      },
    },
  )
}
