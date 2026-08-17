'use client'

import { useEffect, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import {
  useAccount,
  useChainId,
  useReadContract,
  useWaitForTransactionReceipt,
  useWriteContract,
} from 'wagmi'
import type { House } from '@/lib/houses'
import { houseIdBytes, rarityToIndex } from '@/lib/relic-ids'
import { getRelicNftAddress } from '@/lib/relics'
import { robinhoodChain } from '@/lib/chain'
import { relicNftAbi } from '@/lib/contracts/abis'
import { cn } from '@/lib/utils'
import { useWave0WaitlistContext } from '@/lib/waitlist/waitlist-context'

function defaultRarity(house: House) {
  if (house.id === 'gm') return 'Classic' as const
  if (house.id === 'wojak') return 'Rare' as const
  if (house.id === 'pepe' || house.id === 'chad') return 'Legendary' as const
  return 'Genesis' as const
}

type OnChainHouse = {
  exists: boolean
  keyed: boolean
  mintOpen: boolean
  contentHash: `0x${string}`
  ronteStatus: number
  supplyCap: number
  minted: number
  maxPerWallet: number
}

function parseHouse(data: unknown): OnChainHouse | null {
  if (!data) return null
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
    supplyCap: Number(d.supplyCap),
    minted: Number(d.minted),
    maxPerWallet: Number(d.maxPerWallet),
  }
}

export function ClaimRelicButton({ house, className }: { house: House; className?: string }) {
  const relic = getRelicNftAddress()
  const queryClient = useQueryClient()
  const { address, isConnected } = useAccount()
  const chainId = useChainId()
  const onTarget = chainId === robinhoodChain.id
  const {
    joined: waitlisted,
    status,
    busy: joining,
    error: joinError,
    join,
    full,
    waitlistOpen,
  } = useWave0WaitlistContext()
  const waitlistReady = status !== null

  const { writeContract, data: txHash, isPending, error, reset } = useWriteContract()
  const { isLoading: confirming, isSuccess } = useWaitForTransactionReceipt({ hash: txHash })
  const [confirmed, setConfirmed] = useState(false)

  const enabled = Boolean(relic && address && onTarget)
  const houseBytes = houseIdBytes(house.id)

  const { data: allowed } = useReadContract({
    address: relic ?? undefined,
    abi: relicNftAbi,
    functionName: 'allowlist',
    args: address ? [address] : undefined,
    query: { enabled },
  })

  const { data: houseData, refetch: refetchHouse } = useReadContract({
    address: relic ?? undefined,
    abi: relicNftAbi,
    functionName: 'houses',
    args: [houseBytes],
    query: { enabled: Boolean(relic && onTarget) },
  })

  const { data: walletMinted, refetch: refetchWalletMinted } = useReadContract({
    address: relic ?? undefined,
    abi: relicNftAbi,
    functionName: 'mintedPerWallet',
    args: address ? [houseBytes, address] : undefined,
    query: { enabled },
  })

  const onChain = parseHouse(houseData)

  useEffect(() => {
    if (!isSuccess) return
    setConfirmed(true)
    void refetchHouse()
    void refetchWalletMinted()
    void queryClient.invalidateQueries()
  }, [isSuccess, queryClient, refetchHouse, refetchWalletMinted])

  if (!relic || !isConnected || !onTarget) return null

  const busy = isPending || confirming
  const walletCount = Number(walletMinted ?? 0)
  const hitWalletCap = onChain ? walletCount >= onChain.maxPerWallet : false
  const onChainAllowlisted = allowed === true
  const notOnWaitlist = waitlistReady && !waitlisted && allowed !== true
  const waitlistedPendingSync = waitlisted && allowed === false
  const attested =
    onChain &&
    onChain.ronteStatus === 2 &&
    onChain.contentHash !== '0x' &&
    onChain.contentHash !== '0x0000000000000000000000000000000000000000000000000000000000000000'
  const mintClosed = onChain && (!onChain.mintOpen || !onChain.keyed || !attested)
  const soldOut = onChain && onChain.minted >= onChain.supplyCap
  const canMint = onChainAllowlisted && !mintClosed && !soldOut && !hitWalletCap && !busy

  const left = onChain ? Math.max(0, onChain.supplyCap - onChain.minted) : null

  let label = `Claim ${house.ticker}`
  let mode: 'claim' | 'join' | 'disabled' = 'claim'

  if (!waitlistReady) {
    label = 'Checking list…'
    mode = 'disabled'
  } else if (notOnWaitlist) {
    label = !waitlistOpen
      ? 'Waitlist closed'
      : full
        ? 'Waitlist full'
        : joining
          ? 'Joining…'
          : 'Join Wave 0 waitlist'
    mode = !waitlistOpen || full ? 'disabled' : 'join'
  } else if (waitlistedPendingSync) {
    label = 'Waitlisted · sync pending'
    mode = 'disabled'
  } else if (!onChainAllowlisted) {
    label = 'Not on Wave 0'
    mode = 'disabled'
  } else if (onChain && !attested) {
    label = 'House not attested'
    mode = 'disabled'
  } else if (mintClosed) {
    label = 'Mint closed'
    mode = 'disabled'
  } else if (soldOut) {
    label = 'Sold out'
    mode = 'disabled'
  } else if (hitWalletCap || confirmed) {
    label = 'Claimed ✓'
    mode = 'disabled'
  } else if (busy) {
    label = 'Minting…'
    mode = 'disabled'
  }

  const disabled =
    mode === 'disabled' ||
    (mode === 'join' && (joining || full)) ||
    (mode === 'claim' && (!canMint || busy || confirmed))

  return (
    <div className={cn('space-y-1', className)}>
      <button
        type="button"
        disabled={disabled}
        onClick={() => {
          if (mode === 'join') {
            void join()
            return
          }
          if (mode !== 'claim' || !canMint) return
          reset()
          setConfirmed(false)
          writeContract({
            address: relic,
            abi: relicNftAbi,
            functionName: 'mintWave0',
            args: [houseBytes, rarityToIndex[defaultRarity(house)]],
            chainId: robinhoodChain.id,
          })
        }}
        className={cn(
          'w-full border-[3px] border-foreground px-3 py-2 font-display text-[11px] uppercase tracking-wide shadow-[3px_3px_0_0_#ff4ecd] disabled:opacity-50',
          mode === 'join'
            ? 'bg-hot text-background'
            : 'bg-primary text-primary-foreground',
        )}
      >
        {label}
      </button>
      {onChain?.exists ? (
        <p className="font-mono text-[10px] text-muted-foreground">
          {left !== null ? `${left} left` : '—'} · {onChain.minted}/{onChain.supplyCap} minted
          {onChain.mintOpen ? ' · open' : ' · waiting for Wave 0 open'}
        </p>
      ) : null}
      {joinError && mode === 'join' ? (
        <p className="break-words text-[10px] text-hot">{joinError}</p>
      ) : null}
      {error ? (
        <p className="break-words text-[10px] text-hot">
          {'shortMessage' in error && typeof error.shortMessage === 'string'
            ? error.shortMessage
            : error.message}
        </p>
      ) : null}
    </div>
  )
}
