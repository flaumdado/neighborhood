import { trustedMemes } from '@/lib/data'

export function MemeMarquee() {
  const items = [...trustedMemes, ...trustedMemes]
  return (
    <div className="relative border-y border-white/10 bg-white/[0.02] py-6">
      <p className="mb-5 text-center font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
        Preserving the legends
      </p>
      <div className="relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="flex shrink-0 animate-marquee items-center gap-12 pr-12">
          {items.map((name, i) => (
            <span
              key={i}
              className="whitespace-nowrap font-mono text-lg font-medium tracking-tight text-foreground/40 transition-colors hover:text-lime"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
