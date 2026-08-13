'use client'

import { useEffect, useRef, useState } from 'react'
import { formatEther } from 'viem'
import {
  useAccount,
  useBalance,
  useChainId,
  useConnect,
  useDisconnect,
  useSwitchChain,
} from 'wagmi'
import { Check, ChevronDown, Copy, LogOut, Wallet } from 'lucide-react'
import { cn } from '@/lib/utils'
import { robinhoodChain, shortenAddress } from '@/lib/chain'

function formatEth(value?: bigint) {
  if (value === undefined) return '—'
  const n = Number(formatEther(value))
  if (!Number.isFinite(n)) return '—'
  if (n === 0) return '0'
  if (n < 0.0001) return '<0.0001'
  return n.toLocaleString(undefined, { maximumFractionDigits: 4 })
}

function connectorLabel(id: string, name: string) {
  if (id === 'injected' || name.toLowerCase().includes('injected')) return 'Browser wallet'
  if (id === 'walletConnect') return 'WalletConnect'
  return name
}

function friendlyConnectError(message?: string) {
  if (!message) return null
  const m = message.toLowerCase()
  if (m.includes('metamask') || m.includes('provider not found') || m.includes('extension not found')) {
    return 'No browser wallet found. Install MetaMask or use WalletConnect.'
  }
  if (m.includes('rejected') || m.includes('denied')) return 'Connection rejected.'
  return message
}

/** Connect / account control — wagmi injected + WalletConnect. */
export function WalletButton({ className }: { className?: string }) {
  const { address, isConnected } = useAccount()
  const chainId = useChainId()
  const { connect, connectors, isPending, error, reset } = useConnect()
  const { disconnect, isPending: disconnecting } = useDisconnect()
  const { switchChain, isPending: switching } = useSwitchChain()
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const wrongNetwork = isConnected && chainId !== robinhoodChain.id
  const connectError = friendlyConnectError(error?.message)

  useEffect(() => {
    if (!open) return
    function onDoc(e: MouseEvent) {
      if (!menuRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [open])

  useEffect(() => {
    if (!isConnected || chainId === robinhoodChain.id || !switchChain) return
    try {
      switchChain({ chainId: robinhoodChain.id })
    } catch {
      /* user may reject */
    }
  }, [isConnected, chainId, switchChain])

  async function onCopy() {
    if (!address) return
    try {
      await navigator.clipboard.writeText(address)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      /* ignore */
    }
  }

  function onDisconnect() {
    setOpen(false)
    reset()
    disconnect()
  }

  function onPickConnector(connector: (typeof connectors)[number]) {
    setOpen(false)
    reset()
    connect(
      { connector, chainId: robinhoodChain.id },
      {
        onError() {
          /* surfaced via useConnect().error — avoid unhandled rejection overlay */
        },
      },
    )
  }

  if (wrongNetwork) {
    return (
      <button
        type="button"
        disabled={switching || !switchChain}
        onClick={() => switchChain?.({ chainId: robinhoodChain.id })}
        className={cn(
          'border-[3px] border-foreground bg-hot px-3 py-2 font-display text-xs uppercase tracking-wide text-background shadow-[4px_4px_0_0_#39e0ff] disabled:opacity-60',
          className,
        )}
      >
        {switching ? 'Switching…' : 'Robinhood Chain'}
      </button>
    )
  }

  if (isConnected && address) {
    return (
      <div className={cn('relative', className)} ref={menuRef}>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center gap-1.5 border-[3px] border-foreground bg-card px-3 py-2 font-mono text-xs font-bold text-lime shadow-[4px_4px_0_0_#b8ff00] transition-transform hover:-translate-y-0.5"
          aria-expanded={open}
          aria-haspopup="menu"
        >
          {shortenAddress(address, 4)}
          <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
        {open ? (
          <div
            role="menu"
            className="absolute right-0 z-50 mt-2 w-52 overflow-hidden border-[3px] border-foreground bg-background shadow-[4px_4px_0_0_#b8ff00]"
          >
            <button
              type="button"
              role="menuitem"
              onClick={() => void onCopy()}
              className="flex w-full items-center gap-2 px-3 py-2.5 text-left text-sm text-foreground hover:bg-card"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-lime" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied' : 'Copy address'}
            </button>
            <button
              type="button"
              role="menuitem"
              disabled={disconnecting}
              onClick={onDisconnect}
              className="flex w-full items-center gap-2 border-t-[3px] border-foreground px-3 py-2.5 text-left text-sm text-hot hover:bg-card disabled:opacity-50"
            >
              <LogOut className="h-3.5 w-3.5" />
              Disconnect
            </button>
          </div>
        ) : null}
      </div>
    )
  }

  return (
    <div className={cn('relative', className)} ref={menuRef}>
      <button
        type="button"
        disabled={isPending}
        onClick={() => {
          reset()
          setOpen((v) => !v)
        }}
        className="border-[3px] border-foreground bg-primary px-4 py-2 font-display text-xs uppercase tracking-wide text-primary-foreground shadow-[4px_4px_0_0_#ff4ecd] transition-transform hover:-translate-y-0.5 disabled:opacity-60"
      >
        {isPending ? 'Connecting…' : 'Connect'}
      </button>
      {open ? (
        <div
          role="menu"
          className="absolute right-0 z-50 mt-2 w-56 overflow-hidden border-[3px] border-foreground bg-background shadow-[4px_4px_0_0_#ff4ecd]"
        >
          {connectors.map((connector) => (
            <button
              key={connector.uid}
              type="button"
              role="menuitem"
              disabled={isPending}
              onClick={() => onPickConnector(connector)}
              className="flex w-full items-center gap-2 border-b-[3px] border-foreground px-3 py-2.5 text-left text-sm last:border-b-0 hover:bg-card disabled:opacity-50"
            >
              <Wallet className="h-3.5 w-3.5 text-lime" />
              {connectorLabel(connector.id, connector.name)}
            </button>
          ))}
          {connectError ? (
            <p className="border-t-[3px] border-foreground px-3 py-2 text-[10px] text-hot">{connectError}</p>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}

/** Compact native ETH balance on Robinhood Chain when connected. */
export function WalletBalance({ className }: { className?: string }) {
  const { address, isConnected } = useAccount()
  const chainId = useChainId()
  const onTarget = chainId === robinhoodChain.id
  const { data, isLoading } = useBalance({
    address,
    chainId: robinhoodChain.id,
    query: { enabled: Boolean(address) && onTarget },
  })

  if (!isConnected || !address || !onTarget) return null

  return (
    <div
      className={cn(
        'hidden items-center border-[3px] border-foreground bg-background px-2.5 py-1.5 font-mono text-[11px] font-bold sm:inline-flex',
        className,
      )}
    >
      <span className="text-muted-foreground">ETH</span>
      <span className="ml-2 text-lime">{isLoading ? '…' : formatEth(data?.value)}</span>
    </div>
  )
}

/** Hero CTA — same connect flow as navbar. */
export function ConnectCta({ className }: { className?: string }) {
  const { address, isConnected } = useAccount()
  const { connect, connectors, isPending, error, reset } = useConnect()
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const connectError = friendlyConnectError(error?.message)

  useEffect(() => {
    if (!open) return
    function onDoc(e: MouseEvent) {
      if (!menuRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [open])

  function onPickConnector(connector: (typeof connectors)[number]) {
    setOpen(false)
    reset()
    connect(
      { connector, chainId: robinhoodChain.id },
      {
        onError() {
          /* keep error in useConnect state */
        },
      },
    )
  }

  if (isConnected && address) {
    return (
      <span
        className={cn(
          'inline-flex items-center justify-center border-[3px] border-foreground bg-card px-6 py-3 font-mono text-sm font-bold text-lime shadow-[5px_5px_0_0_#b8ff00]',
          className,
        )}
      >
        {shortenAddress(address, 4)}
      </span>
    )
  }

  return (
    <div className={cn('relative inline-flex flex-col items-start gap-2', className)} ref={menuRef}>
      <button
        type="button"
        disabled={isPending}
        onClick={() => {
          reset()
          setOpen((v) => !v)
        }}
        className="inline-flex items-center justify-center gap-2 border-[3px] border-foreground bg-primary px-6 py-3 font-display text-sm uppercase tracking-wide text-primary-foreground shadow-[5px_5px_0_0_#ff4ecd] transition-transform hover:-translate-y-0.5 disabled:opacity-60"
      >
        {isPending ? 'Connecting…' : 'Connect Wallet'}
      </button>
      {open ? (
        <div
          role="menu"
          className="absolute left-0 top-full z-50 mt-2 w-56 overflow-hidden border-[3px] border-foreground bg-background shadow-[4px_4px_0_0_#ff4ecd]"
        >
          {connectors.map((connector) => (
            <button
              key={connector.uid}
              type="button"
              role="menuitem"
              disabled={isPending}
              onClick={() => onPickConnector(connector)}
              className="flex w-full items-center gap-2 border-b-[3px] border-foreground px-3 py-2.5 text-left text-sm last:border-b-0 hover:bg-card disabled:opacity-50"
            >
              <Wallet className="h-3.5 w-3.5 text-lime" />
              {connectorLabel(connector.id, connector.name)}
            </button>
          ))}
          {connectError ? (
            <p className="border-t-[3px] border-foreground px-3 py-2 text-[10px] text-hot">{connectError}</p>
          ) : null}
        </div>
      ) : null}
      {!open && connectError ? (
        <p className="max-w-xs text-[11px] text-hot">{connectError}</p>
      ) : null}
    </div>
  )
}
