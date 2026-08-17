import { NextResponse } from 'next/server'
import { createPublicClient, http, isAddress } from 'viem'
import { houses } from '@/lib/houses'
import { houseIdBytes, indexToRarity } from '@/lib/relic-ids'
import { robinhoodChain, IS_TESTNET } from '@/lib/chain'
import { relicNftAbi } from '@/lib/contracts/abis'
import { getHouseProvenance, ronteStatusFromChain, shortHash } from '@/lib/provenance'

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

type HouseChainState = {
  exists: boolean
  keyed: boolean
  mintOpen: boolean
  contentHash: `0x${string}`
  ronteStatus: number
  supplyCap: number
  minted: number
  maxPerWallet: number
}

function parseHouseState(data: unknown): HouseChainState {
  if (Array.isArray(data)) {
    return {
      exists: Boolean(data[0]),
      keyed: Boolean(data[1]),
      mintOpen: Boolean(data[2]),
      contentHash: String(data[3]) as `0x${string}`,
      ronteStatus: Number(data[4]),
      supplyCap: Number(data[5]),
      minted: Number(data[6]),
      maxPerWallet: Number(data[7]),
    }
  }
  const d = data as Record<string, unknown>
  return {
    exists: Boolean(d.exists),
    keyed: Boolean(d.keyed),
    mintOpen: Boolean(d.mintOpen),
    contentHash: String(d.contentHash || '0x0') as `0x${string}`,
    ronteStatus: Number(d.ronteStatus || 0),
    supplyCap: Number(d.supplyCap || 0),
    minted: Number(d.minted || 0),
    maxPerWallet: Number(d.maxPerWallet || 0),
  }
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
  const provenance = house ? getHouseProvenance(house.id) : null

  const chainStateRaw = house
    ? await client.readContract({
        address: relic,
        abi: relicNftAbi,
        functionName: 'houses',
        args: [houseIdBytes(house.id)],
      })
    : null
  const chainState = chainStateRaw ? parseHouseState(chainStateRaw) : null

  const rarity =
    typeof rarityIdx === 'number' ? indexToRarity[rarityIdx] ?? 'Classic' : 'Classic'
  const name = house ? `${house.name} #${raw}` : `Neighborhood Relic #${raw}`
  const image = absoluteAsset(house?.image ?? '/icon.svg')

  const chainHash = chainState?.contentHash && chainState.contentHash !== '0x'
    ? chainState.contentHash
    : null
  const contentHash = chainHash && chainHash !== '0x0000000000000000000000000000000000000000000000000000000000000000'
    ? chainHash
    : provenance?.contentHash || ''
  const ronte = chainState ? ronteStatusFromChain(chainState.ronteStatus) : provenance?.ronteStatus || 'draft'

  const description = house
    ? `${house.blurb} Wave 0 relic on Robinhood Chain${IS_TESTNET ? ' Testnet' : ''}. Provenance is attested at house-level.`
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
        { trait_type: 'Ronte', value: ronte },
        { trait_type: 'ContentHash', value: contentHash ? shortHash(contentHash, 8) : 'TBA' },
      ],
      provenance: provenance
        ? {
            contentHash: provenance.contentHash,
            evidence: provenance.evidence,
            disclaimer: provenance.disclaimer,
            attestedAt: provenance.attestedAt,
            ronteStatus: provenance.ronteStatus,
          }
        : null,
      neighborhood: {
        houseId: house?.id ?? null,
        owner,
        tokenId: raw,
        network: IS_TESTNET ? 'testnet' : 'mainnet',
        onchain: chainState
          ? {
              keyed: chainState.keyed,
              mintOpen: chainState.mintOpen,
              supplyCap: chainState.supplyCap,
              minted: chainState.minted,
              maxPerWallet: chainState.maxPerWallet,
              contentHash: chainState.contentHash,
              ronteStatus: ronteStatusFromChain(chainState.ronteStatus),
            }
          : null,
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
