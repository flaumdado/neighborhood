import { NextResponse } from 'next/server'
import { createPublicClient, http, isAddress } from 'viem'
import { houses } from '@/lib/houses'
import { houseIdBytes } from '@/lib/relic-ids'
import { robinhoodChain, IS_TESTNET } from '@/lib/chain'
import { relicNftAbi } from '@/lib/contracts/abis'
import { getHouseProvenance, ronteStatusFromChain } from '@/lib/provenance'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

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
  ctx: { params: Promise<{ id: string }> },
) {
  const { id } = await ctx.params
  const house = houses.find((h) => h.id === id)
  const provenance = getHouseProvenance(id)

  if (!house || !provenance) {
    return NextResponse.json({ error: 'Unknown house' }, { status: 404 })
  }

  const relic = process.env.NEXT_PUBLIC_RELIC_NFT_ADDRESS?.trim()
  if (!relic || !isAddress(relic)) {
    return NextResponse.json({ error: 'Relic contract not configured' }, { status: 503 })
  }

  const client = createPublicClient({
    chain: robinhoodChain,
    transport: http(robinhoodChain.rpcUrls.default.http[0]),
  })

  const stateRaw = await client.readContract({
    address: relic,
    abi: relicNftAbi,
    functionName: 'houses',
    args: [houseIdBytes(id)],
  })
  const state = parseHouseState(stateRaw)

  return NextResponse.json({
    house,
    provenance,
    onchain: {
      exists: state.exists,
      keyed: state.keyed,
      mintOpen: state.mintOpen,
      contentHash: state.contentHash,
      ronteStatus: ronteStatusFromChain(state.ronteStatus),
      supplyCap: state.supplyCap,
      minted: state.minted,
      maxPerWallet: state.maxPerWallet,
      contract: relic,
      attestTx: provenance.attestTx ?? null,
      explorer: {
        contract: `${robinhoodChain.blockExplorers?.default.url}/address/${relic}`,
        attestTx: provenance.attestTx
          ? `${robinhoodChain.blockExplorers?.default.url}/tx/${provenance.attestTx}`
          : null,
      },
    },
    network: IS_TESTNET ? 'testnet' : 'mainnet',
  })
}
