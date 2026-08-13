import { NextResponse } from 'next/server'
import { isAddress, verifyMessage } from 'viem'
import { getWaitlistNetwork, waitlistMessage } from '@/lib/waitlist/config'
import {
  getWaitlistCounts,
  isOnWaitlist,
  joinWaitlist,
  storageMode,
} from '@/lib/waitlist/store'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

function dbError(err: unknown) {
  const message = err instanceof Error ? err.message : 'Database unavailable'
  const status = /DATABASE_URL/i.test(message) ? 503 : 500
  return NextResponse.json({ error: message }, { status })
}

export async function GET(req: Request) {
  try {
    const network = getWaitlistNetwork()
    const { searchParams } = new URL(req.url)
    const address = searchParams.get('address')
    const { count, cap } = await getWaitlistCounts(network)
    const joined =
      address && isAddress(address) ? await isOnWaitlist(network, address) : false

    return NextResponse.json({
      network,
      cap,
      count,
      remaining: Math.max(0, cap - count),
      joined,
      storage: storageMode(),
    })
  } catch (err) {
    return dbError(err)
  }
}

export async function POST(req: Request) {
  const network = getWaitlistNetwork()

  let body: { address?: string; signature?: string }
  try {
    body = (await req.json()) as { address?: string; signature?: string }
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const address = body.address
  const signature = body.signature
  if (!address || !isAddress(address) || !signature || typeof signature !== 'string') {
    return NextResponse.json({ error: 'address and signature required' }, { status: 400 })
  }

  const message = waitlistMessage(network, address)
  let valid = false
  try {
    valid = await verifyMessage({
      address,
      message,
      signature: signature as `0x${string}`,
    })
  } catch {
    valid = false
  }
  if (!valid) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 })
  }

  try {
    const result = await joinWaitlist(network, address)
    if (!result.ok) {
      if (result.reason === 'full') {
        return NextResponse.json(
          { error: 'Waitlist full', count: result.count, cap: result.cap, network },
          { status: 409 },
        )
      }
      return NextResponse.json({ error: 'Invalid address' }, { status: 400 })
    }

    return NextResponse.json({
      ok: true,
      already: result.already,
      count: result.count,
      cap: result.cap,
      remaining: Math.max(0, result.cap - result.count),
      network,
      storage: storageMode(),
    })
  } catch (err) {
    return dbError(err)
  }
}
