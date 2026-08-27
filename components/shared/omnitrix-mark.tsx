import { cn } from '@/lib/utils'

/**
 * Original geometric brand mark: a ringed core with an hourglass cut.
 * Simple icon geometry only — no copyrighted artwork.
 */
export function OmnitrixMark({
  className,
  animated = false,
  color,
  size,
}: {
  className?: string
  animated?: boolean
  /** Overrides `currentColor` for signature-coloured variants. */
  color?: string
  /** Explicit pixel size; falls back to the `size-8` utility. */
  size?: number
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden
      width={size}
      height={size}
      style={color ? { color } : undefined}
      className={cn(!size && 'size-8', className)}
    >
      <circle cx="24" cy="24" r="22" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" />
      <circle
        cx="24"
        cy="24"
        r="16.5"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeDasharray="72 32"
        className={animated ? 'origin-center animate-spin-slow' : undefined}
      />
      <circle cx="24" cy="24" r="12" fill="currentColor" fillOpacity="0.12" />
      <path
        d="M16 15h16l-8 9 8 9H16l8-9-8-9Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function BrandLock({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <OmnitrixMark className="size-7 text-primary drop-shadow-[0_0_10px_color-mix(in_oklab,var(--primary)_60%,transparent)]" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[0.95rem] font-semibold tracking-tight">
          Omnitrix
        </span>
        <span className="font-mono text-[0.6rem] tracking-[0.22em] text-muted-foreground uppercase">
          Universe
        </span>
      </span>
    </span>
  )
}
