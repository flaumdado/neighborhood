export type WaitlistNetwork = 'testnet' | 'mainnet'

export const WAITLIST_CAP = Math.min(
  10_000,
  Math.max(1, Number(process.env.WAITLIST_CAP || 100) || 100),
)

export function getWaitlistNetwork(): WaitlistNetwork {
  return (process.env.NEXT_PUBLIC_CHAIN_ENV || 'testnet').toLowerCase() === 'mainnet'
    ? 'mainnet'
    : 'testnet'
}

export function waitlistMessage(network: WaitlistNetwork, address: string) {
  return [
    'Neighborhood Wave 0 waitlist',
    `Network: ${network}`,
    `Address: ${address.toLowerCase()}`,
  ].join('\n')
}
