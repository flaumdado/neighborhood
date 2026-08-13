import { IS_TESTNET } from '@/lib/chain'
import { cn } from '@/lib/utils'

/** Site-configured chain env (NEXT_PUBLIC_CHAIN_ENV) — not the wallet's current chain. */
export function NetworkBadge({ className }: { className?: string }) {
  const label = IS_TESTNET ? 'testnet' : 'mainnet'

  return (
    <span
      title={
        IS_TESTNET
          ? 'Site is on Robinhood Chain Testnet (46630)'
          : 'Site is on Robinhood Chain Mainnet (4663)'
      }
      className={cn(
        'inline-flex items-center border-[2px] border-foreground px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider',
        IS_TESTNET ? 'bg-cyan text-background' : 'bg-lime text-background',
        className,
      )}
    >
      {label}
    </span>
  )
}
