import { cn } from '@/lib/utils'

export function LogoMark({
  className,
  title = 'Neighborhood',
}: {
  className?: string
  title?: string
}) {
  return (
    <span
      title={title}
      aria-hidden={title ? undefined : true}
      className={cn(
        'flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-[0_0_20px_-2px_rgba(184,255,0,0.7)]',
        className,
      )}
    >
      <span className="text-base font-black leading-none">N</span>
      {title ? <span className="sr-only">{title}</span> : null}
    </span>
  )
}
