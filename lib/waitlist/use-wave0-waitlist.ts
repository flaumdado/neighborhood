'use client'

import { useCallback, useEffect, useState } from 'react'
import { useAccount, useChainId, useSignMessage, useSwitchChain } from 'wagmi'
import { IS_TESTNET, robinhoodChain } from '@/lib/chain'
import { WAITLIST_OPEN, waitlistMessage, type WaitlistNetwork } from '@/lib/waitlist/config'

export type WaitlistStatus = {
  network: string
  cap: number
  count: number
  remaining: number
  joined: boolean
}

export function useWave0Waitlist() {
  const { address, isConnected } = useAccount()
  const chainId = useChainId()
  const { switchChain, isPending: switching } = useSwitchChain()
  const { signMessageAsync, isPending: signing } = useSignMessage()
  const [status, setStatus] = useState<WaitlistStatus | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [loadError, setLoadError] = useState<string | null>(null)

  const network: WaitlistNetwork = IS_TESTNET ? 'testnet' : 'mainnet'
  const onTarget = chainId === robinhoodChain.id

  const refresh = useCallback(async (addr?: string) => {
    if (!WAITLIST_OPEN) return null
    const q = addr ? `?address=${encodeURIComponent(addr)}` : ''
    const res = await fetch(`/api/waitlist${q}`, { cache: 'no-store' })
    const data = (await res.json()) as WaitlistStatus & { error?: string }
    if (!res.ok) {
      setLoadError(data.error || 'Waitlist unavailable')
      return null
    }
    setLoadError(null)
    setStatus(data)
    return data
  }, [])

  useEffect(() => {
    if (!WAITLIST_OPEN) return
    void refresh(address)
    const t = setInterval(() => void refresh(address), 15_000)
    return () => clearInterval(t)
  }, [address, refresh])

  async function join() {
    if (!WAITLIST_OPEN) {
      setError('Waitlist is closed while houses are settling provenance.')
      return false
    }
    if (!address) {
      setError('Connect a wallet first')
      return false
    }
    if (!onTarget) {
      setError(`Switch to ${robinhoodChain.name} first`)
      return false
    }
    setError(null)
    setBusy(true)
    try {
      const message = waitlistMessage(network, address)
      const signature = await signMessageAsync({ message })
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ address, signature }),
      })
      const data = (await res.json()) as { error?: string }
      if (!res.ok) {
        setError(data.error || 'Could not join waitlist')
        return false
      }
      await refresh(address)
      return true
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Sign rejected'
      if (/reject|denied|cancel/i.test(msg)) setError('Signature rejected.')
      else setError(msg)
      return false
    } finally {
      setBusy(false)
    }
  }

  function switchToSiteChain() {
    switchChain?.({ chainId: robinhoodChain.id })
  }

  return {
    address,
    isConnected,
    network,
    onTarget,
    status,
    error,
    loadError,
    busy: busy || signing,
    switching,
    refresh,
    join,
    switchToSiteChain,
    joined: Boolean(status?.joined),
    full: status ? status.count >= status.cap : false,
    waitlistOpen: WAITLIST_OPEN,
  }
}
