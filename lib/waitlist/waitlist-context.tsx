'use client'

import { createContext, useContext, type ReactNode } from 'react'
import { useWave0Waitlist } from '@/lib/waitlist/use-wave0-waitlist'

type WaitlistApi = ReturnType<typeof useWave0Waitlist>

const WaitlistContext = createContext<WaitlistApi | null>(null)

export function Wave0WaitlistProvider({ children }: { children: ReactNode }) {
  const api = useWave0Waitlist()
  return <WaitlistContext.Provider value={api}>{children}</WaitlistContext.Provider>
}

export function useWave0WaitlistContext() {
  const ctx = useContext(WaitlistContext)
  if (!ctx) {
    throw new Error('useWave0WaitlistContext must be used within Wave0WaitlistProvider')
  }
  return ctx
}
