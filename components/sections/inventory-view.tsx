'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useAccount, useChainId, useReadContract } from 'wagmi'
import { ArrowLeft } from 'lucide-react'
import { Navbar } from '@/components/sections/navbar'
import { WalletButton, ConnectCta, WalletBalance } from '@/components/wallet-button'
import { JoinWaitlist } from '@/components/join-waitlist'
import { ClaimRelicButton } from '@/components/claim-relic-button'
import { houses } from '@/lib/houses'
import { getRelicNftAddress } from '@/lib/relics'
import { houseIdBytes, indexToRarity } from '@/lib/relic-ids'
import { IS_TESTNET, TESTNET_FAUCET_URL, robinhoodChain, shortenAddress } from '@/lib/chain'
import { relicNftAbi } from '@/lib/contracts/abis'
import { Wave0WaitlistProvider, useWave0WaitlistContext } from '@/lib/waitlist/waitlist-context'

function RelicCard({ tokenId, contract }: { tokenId: bigint; contract: `0x${string}` }) {
  const { data: houseBytes } = useReadContract({
    address: contract,
    abi: relicNftAbi,
    functionName: 'tokenHouse',
    args: [tokenId],
  })
  const { data: rarityIdx } = useReadContract({
    address: contract,
    abi: relicNftAbi,
    functionName: 'tokenRarity',
    args: [tokenId],
  })

  const house = houses.find((h) => houseBytes && houseIdBytes(h.id) === houseBytes)
  const rarity =
    typeof rarityIdx === 'number' ? indexToRarity[rarityIdx] ?? 'Classic' : '—'

  return (
    <div className="border-[3px] border-foreground bg-card p-3 shadow-[4px_4px_0_0_#b8ff00]">
      <div className="relative aspect-square overflow-hidden border-[3px] border-foreground bg-black">
        {house ? (
          <Image src={house.image} alt={house.name} fill className="object-cover" sizes="200px" />
        ) : (
          <div className="flex h-full items-center justify-center font-mono text-xs text-muted-foreground">
            #{tokenId.toString()}
          </div>
        )}
      </div>
      <p className="mt-3 font-display text-sm uppercase">{house?.ticker ?? 'RELIC'}</p>
      <p className="font-mono text-[10px] text-muted-foreground">
        #{tokenId.toString()} · {rarity}
      </p>
    </div>
  )
}

function AllowlistBadge({ address }: { address: `0x${string}` }) {
  const relic = getRelicNftAddress()
  const chainId = useChainId()
  const { data: allowed } = useReadContract({
    address: relic ?? undefined,
    abi: relicNftAbi,
    functionName: 'allowlist',
    args: [address],
    query: { enabled: Boolean(relic && chainId === robinhoodChain.id) },
  })

  if (!relic) return null

  return (
    <span
      className={`border-[2px] border-foreground px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${
        allowed ? 'bg-lime text-background' : 'bg-muted text-muted-foreground'
      }`}
    >
      {allowed ? 'Can claim' : 'Awaiting sync'}
    </span>
  )
}

function OwnedRelics({ address }: { address: `0x${string}` }) {
  const relic = getRelicNftAddress()
  const chainId = useChainId()
  const onTarget = chainId === robinhoodChain.id

  const { data: tokenIds, isLoading, isFetching, refetch } = useReadContract({
    address: relic ?? undefined,
    abi: relicNftAbi,
    functionName: 'tokensOfOwner',
    args: [address],
    query: {
      enabled: Boolean(relic && onTarget),
      refetchOnWindowFocus: true,
    },
  })

  if (!relic) {
    return <p className="font-mono text-sm text-muted-foreground">Relic contract not linked yet.</p>
  }

  if (!onTarget) {
    return (
      <div className="border-[3px] border-foreground bg-hot/10 px-6 py-6 text-center">
        <p className="font-display text-lg uppercase text-hot">Switch to {robinhoodChain.name}</p>
        <p className="mt-1 font-mono text-xs text-muted-foreground">Chain ID {robinhoodChain.id}</p>
      </div>
    )
  }

  if (isLoading) {
    return <p className="font-mono text-sm text-muted-foreground">Loading shelf…</p>
  }

  const ids = (tokenIds as bigint[] | undefined) || []

  if (ids.length === 0) {
    return (
      <div className="border-[3px] border-dashed border-foreground/40 bg-card/50 px-6 py-8 text-center">
        <p className="font-display text-lg uppercase text-muted-foreground">Shelf empty</p>
        <p className="mt-2 text-sm text-muted-foreground">Claim an open house above — relics land here.</p>
        <button
          type="button"
          onClick={() => void refetch()}
          className="mt-3 font-mono text-xs font-bold uppercase text-lime underline"
        >
          Refresh
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-xs font-bold uppercase text-lime">
          {ids.length} relic{ids.length === 1 ? '' : 's'}
          {isFetching ? ' · updating…' : ''}
        </p>
        <button
          type="button"
          onClick={() => void refetch()}
          className="font-mono text-[10px] font-bold uppercase text-muted-foreground underline hover:text-lime"
        >
          Refresh
        </button>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {ids.map((id) => (
          <RelicCard key={id.toString()} tokenId={id} contract={relic} />
        ))}
      </div>
    </div>
  )
}

function HousesRoster({ canShowClaim }: { canShowClaim: boolean }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {houses.map((house) => (
        <div
          key={house.id}
          className="border-[3px] border-foreground bg-card p-3 shadow-[4px_4px_0_0_#09060d]"
        >
          <div className="relative aspect-square overflow-hidden border-[3px] border-foreground bg-black">
            <Image
              src={house.image}
              alt={house.name}
              fill
              className="object-cover"
              sizes="200px"
            />
          </div>
          <div className="mt-3">
            <p className="font-display text-sm uppercase leading-none">{house.ticker}</p>
            <p className="mt-1 font-mono text-[10px] text-muted-foreground">{house.blurb}</p>
            <p className="mt-1 font-mono text-[10px] text-muted-foreground">
              {house.year} · cap {house.supplyCap} · max {house.maxPerWallet}/wallet
            </p>
          </div>
          <div className="mt-3">
            {canShowClaim ? (
              <ClaimRelicButton house={house} />
            ) : (
              <Link
                href="/#wave0"
                className="block border-[2px] border-dashed border-foreground/30 px-2 py-2 text-center font-mono text-[10px] font-bold uppercase text-muted-foreground hover:border-hot hover:text-hot"
              >
                Join Wave 0 first
              </Link>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

function WaitlistGate() {
  const { joined, isConnected, waitlistOpen } = useWave0WaitlistContext()

  if (joined) {
    return (
      <p className="border-[2px] border-foreground bg-lime/15 px-4 py-3 font-mono text-xs font-bold uppercase text-lime">
        You&apos;re on Wave 0 waitlist
        {isConnected ? ' · claim open houses below when synced' : ''}
      </p>
    )
  }

  return (
    <div id="waitlist" className="space-y-3">
      <p className="text-sm text-muted-foreground">
        {waitlistOpen ? (
          <>
            Not on the list yet? Join here or on the{' '}
            <Link href="/#wave0" className="font-bold text-hot underline">
              homepage Wave 0
            </Link>{' '}
            section.
          </>
        ) : (
          'Waitlist opens after house provenance attestation is settled.'
        )}
      </p>
      <JoinWaitlist />
    </div>
  )
}

export function InventoryView() {
  const { address, isConnected } = useAccount()
  const chainId = useChainId()
  const onTarget = chainId === robinhoodChain.id

  return (
    <Wave0WaitlistProvider>
      <main className="relative min-h-screen overflow-x-hidden bg-background">
        <Navbar />

        <div className="mx-auto max-w-5xl px-5 pb-24 pt-28 sm:px-8">
          <Link
            href="/#wave0"
            className="mb-8 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground transition-colors hover:text-lime"
          >
            <ArrowLeft className="size-3.5" />
            Wave 0 on home
          </Link>

          <header className="relative mb-10 border-[3px] border-foreground bg-card p-6 shadow-[8px_8px_0_0_#b8ff00] sm:p-8">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-2 rainbow-strip animate-rainbow" />
            <p className="mb-4 inline-block -rotate-2 border-[3px] border-foreground bg-hot px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-background">
              cabinet · {IS_TESTNET ? 'testnet' : 'mainnet'}
            </p>
            <h1 className="font-display text-stamp text-4xl uppercase leading-none sm:text-5xl">
              Houses & <span className="text-lime">shelf</span>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {IS_TESTNET
                ? 'Claim relics from open houses. Your mints show on the shelf below.'
                : 'Mainnet inventory is intentionally empty while houses are being settled.'}
            </p>
            {IS_TESTNET ? (
              <p className="mt-3 font-mono text-[11px] text-cyan">
                Need gas?{' '}
                <a
                  href={TESTNET_FAUCET_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  Testnet faucet
                </a>
              </p>
            ) : null}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {isConnected && address ? (
                <>
                  <p className="font-mono text-xs font-bold text-lime">
                    {shortenAddress(address, 6)}
                  </p>
                  <AllowlistBadge address={address} />
                  <WalletBalance className="!inline-flex" />
                  <WalletButton />
                </>
              ) : (
                <ConnectCta redirectTo={null} />
              )}
            </div>
            {isConnected && !onTarget ? (
              <p className="mt-3 font-mono text-xs text-hot">
                Switch wallet to {robinhoodChain.name} (chain {robinhoodChain.id}).
              </p>
            ) : null}
          </header>

          {IS_TESTNET ? (
            <div className="space-y-12">
              <section>
                <WaitlistGate />
              </section>

              <section id="houses">
                <h2 className="font-display text-stamp mb-2 text-2xl uppercase">
                  Houses <span className="text-cyan">roster</span>
                </h2>
                <p className="mb-5 text-sm text-muted-foreground">
                  Claim when mint is open, attested, and allowlist sync is complete.
                </p>
                <HousesRoster canShowClaim={isConnected} />
              </section>

              <section id="shelf">
                <h2 className="font-display text-stamp mb-4 text-2xl uppercase">
                  Your <span className="text-lime">shelf</span>
                </h2>
                {isConnected && address ? (
                  <OwnedRelics address={address} />
                ) : (
                  <div className="border-[3px] border-foreground bg-background px-6 py-8 text-center shadow-[5px_5px_0_0_#ff4ecd]">
                    <p className="font-display text-xl uppercase">Connect to see your shelf</p>
                    <div className="mt-5 flex justify-center">
                      <ConnectCta redirectTo={null} />
                    </div>
                  </div>
                )}
              </section>
            </div>
          ) : (
            <section className="border-[3px] border-foreground bg-card px-6 py-10 text-center shadow-[6px_6px_0_0_#09060d]">
              <p className="font-display text-2xl uppercase text-muted-foreground">Inventory is empty</p>
              <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">
                No meme houses are published on mainnet yet. We are settling provenance and will open
                inventory after launch.
              </p>
            </section>
          )}
        </div>
      </main>
    </Wave0WaitlistProvider>
  )
}
