import { trustedMemes } from '@/lib/data'

const colors = ['text-lime', 'text-hot', 'text-cyan', 'text-foreground']

export function MemeMarquee() {
  const items = [...trustedMemes, ...trustedMemes]
  return (
    <div className="relative border-y-[3px] border-foreground bg-card py-5">
      <div className="mb-4 h-1.5 w-full rainbow-strip animate-rainbow" />
      <p className="mb-4 text-center font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
        gm · wagmi · forever neighbors
      </p>
      <div className="relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex shrink-0 animate-marquee items-center gap-10 pr-10">
          {items.map((name, i) => (
            <span
              key={i}
              className={`whitespace-nowrap font-display text-xl uppercase tracking-wide ${colors[i % colors.length]}`}
            >
              ★ {name}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-4 h-1.5 w-full rainbow-strip animate-rainbow" />
    </div>
  )
}
