import { and, asc, eq } from 'drizzle-orm'
import { getDb, wave0Waitlist } from '@/lib/db'
import { WAITLIST_CAP, type WaitlistNetwork } from '@/lib/waitlist/config'

export type WaitlistEntry = {
  address: `0x${string}`
  joinedAt: string
}

export type WaitlistSnapshot = {
  network: WaitlistNetwork
  cap: number
  count: number
  entries: WaitlistEntry[]
}

export function storageMode() {
  return 'postgres' as const
}

function newId() {
  return `wl_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`
}

export async function getWaitlist(network: WaitlistNetwork): Promise<WaitlistSnapshot> {
  const db = getDb()
  const rows = await db
    .select()
    .from(wave0Waitlist)
    .where(eq(wave0Waitlist.network, network))
    .orderBy(asc(wave0Waitlist.joinedAt))

  return {
    network,
    cap: WAITLIST_CAP,
    count: rows.length,
    entries: rows.map((r) => ({
      address: r.address as `0x${string}`,
      joinedAt: r.joinedAt.toISOString(),
    })),
  }
}

export async function getWaitlistCounts(network: WaitlistNetwork) {
  // Neon HTTP + drizzle `count()` can return an empty/odd shape — use row length (cap is 100).
  const snapshot = await getWaitlist(network)
  return { count: snapshot.count, cap: snapshot.cap }
}

export async function isOnWaitlist(network: WaitlistNetwork, address: string) {
  const db = getDb()
  const normalized = address.toLowerCase()
  const rows = await db
    .select({ id: wave0Waitlist.id })
    .from(wave0Waitlist)
    .where(and(eq(wave0Waitlist.network, network), eq(wave0Waitlist.address, normalized)))
    .limit(1)
  return rows.length > 0
}

export type JoinResult =
  | { ok: true; already: boolean; count: number; cap: number }
  | { ok: false; reason: 'full' | 'invalid'; count: number; cap: number }

export async function joinWaitlist(
  network: WaitlistNetwork,
  address: `0x${string}`,
): Promise<JoinResult> {
  const normalized = address.toLowerCase() as `0x${string}`
  if (!/^0x[a-f0-9]{40}$/.test(normalized)) {
    return { ok: false, reason: 'invalid', count: 0, cap: WAITLIST_CAP }
  }

  if (await isOnWaitlist(network, normalized)) {
    const { count: c } = await getWaitlistCounts(network)
    return { ok: true, already: true, count: c, cap: WAITLIST_CAP }
  }

  const { count: current } = await getWaitlistCounts(network)
  if (current >= WAITLIST_CAP) {
    return { ok: false, reason: 'full', count: current, cap: WAITLIST_CAP }
  }

  try {
    await getDb().insert(wave0Waitlist).values({
      id: newId(),
      network,
      address: normalized,
    })
  } catch (err) {
    const msg = err instanceof Error ? err.message : ''
    if (/unique|duplicate/i.test(msg)) {
      const { count: c } = await getWaitlistCounts(network)
      return { ok: true, already: true, count: c, cap: WAITLIST_CAP }
    }
    throw err
  }

  const { count: next } = await getWaitlistCounts(network)
  return { ok: true, already: false, count: next, cap: WAITLIST_CAP }
}
