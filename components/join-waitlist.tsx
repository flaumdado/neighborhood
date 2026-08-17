'use client'

import { IS_TESTNET, robinhoodChain } from '@/lib/chain'
import { useWave0WaitlistContext } from '@/lib/waitlist/waitlist-context'

export function JoinWaitlist({ className }: { className?: string }) {
  const {
    isConnected,
    address,
    network,
    onTarget,
    status,
    error,
    loadError,
    busy,
    switching,
    join,
    switchToSiteChain,
    joined,
    full,
    waitlistOpen,
  } = useWave0WaitlistContext()

  const count = status?.count ?? 0
  const cap = status?.cap ?? 100
  const remaining = status ? Math.max(0, status.remaining ?? cap - count) : null
  const pct = status && cap > 0 ? Math.min(100, (count / cap) * 100) : 0

  return (
    <div
      id="waitlist-card"
      className={
        className ??
        'border-[3px] border-foreground bg-background px-5 py-5 shadow-[5px_5px_0_0_#ff4ecd]'
      }
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-display text-lg uppercase leading-none">Wave 0 waitlist</p>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">
            Connect anytime. Join here or from any house card. After mint opens, only waitlisted
            wallets (synced on-chain) can claim.
          </p>
        </div>
        <p className="font-mono text-[11px] font-bold uppercase text-cyan">
          {waitlistOpen ? (status ? `${count} / ${cap} spots` : '…') : 'closed'} · {network}
        </p>
      </div>

      <div className="mt-4">
        <div className="mb-1 flex justify-between font-mono text-[10px] font-bold uppercase text-muted-foreground">
          <span>Progress</span>
          <span>{waitlistOpen ? (remaining !== null ? `${remaining} left` : '—') : 'relic settlement'}</span>
        </div>
        <div className="h-3 border-[2px] border-foreground bg-muted">
          <div
            className="h-full bg-lime transition-[width] duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <div className="mt-4">
        {!waitlistOpen ? (
          <p className="border-[2px] border-foreground bg-muted px-3 py-2 font-mono text-xs font-bold uppercase text-muted-foreground">
            Waitlist closed now. We reopen after house provenance attestation.
          </p>
        ) : loadError ? (
          <p className="font-mono text-xs text-hot">{loadError}</p>
        ) : !isConnected || !address ? (
          <p className="font-mono text-xs text-muted-foreground">Connect a wallet to join.</p>
        ) : !onTarget ? (
          <div className="space-y-2">
            <p className="font-mono text-xs text-hot">
              Switch to {robinhoodChain.name} (chain {robinhoodChain.id}) to join.
            </p>
            <button
              type="button"
              disabled={switching}
              onClick={() => switchToSiteChain()}
              className="inline-flex border-[3px] border-foreground bg-hot px-4 py-2 font-mono text-xs font-bold uppercase text-background"
            >
              {switching ? 'Switching…' : `Switch to ${IS_TESTNET ? 'testnet' : 'mainnet'}`}
            </button>
          </div>
        ) : joined ? (
          <p className="border-[2px] border-foreground bg-lime px-3 py-2 font-mono text-xs font-bold uppercase text-background">
            You&apos;re on the Wave 0 waitlist · spot reserved
          </p>
        ) : full ? (
          <p className="border-[2px] border-foreground bg-muted px-3 py-2 font-mono text-xs font-bold uppercase text-muted-foreground">
            Waitlist full ({cap} / {cap})
          </p>
        ) : (
          <button
            type="button"
            disabled={busy}
            onClick={() => void join()}
            className="inline-flex items-center justify-center border-[3px] border-foreground bg-primary px-5 py-2.5 font-mono text-xs font-bold uppercase text-primary-foreground shadow-[4px_4px_0_0_#b8ff00] transition-transform hover:-translate-y-0.5 disabled:opacity-60"
          >
            {busy ? 'Confirm in wallet…' : 'Join Wave 0 waitlist'}
          </button>
        )}
        {error ? <p className="mt-2 font-mono text-[11px] text-hot">{error}</p> : null}
      </div>
    </div>
  )
}
