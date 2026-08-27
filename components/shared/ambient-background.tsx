import { cn } from '@/lib/utils'

/**
 * Purely decorative layered background: grid, aurora blooms and vignette.
 * CSS-only so it costs nothing on the main thread.
 */
export function AmbientBackground({
  className,
  variant = 'default',
}: {
  className?: string
  variant?: 'default' | 'subtle'
}) {
  return (
    <div aria-hidden className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}>
      <div className="absolute inset-0 grid-bg opacity-60" />

      <div
        className={cn(
          'absolute -top-40 left-1/2 size-[46rem] -translate-x-1/2 rounded-full blur-[130px] animate-aurora',
          variant === 'subtle' ? 'opacity-20' : 'opacity-40',
        )}
        style={{ background: 'radial-gradient(circle, var(--primary), transparent 65%)' }}
      />
      <div
        className={cn(
          'absolute top-1/3 -right-32 size-[32rem] rounded-full blur-[120px] animate-aurora',
          variant === 'subtle' ? 'opacity-15' : 'opacity-25',
        )}
        style={{
          background: 'radial-gradient(circle, var(--secondary), transparent 65%)',
          animationDelay: '-6s',
        }}
      />
      <div
        className={cn(
          'absolute bottom-0 -left-32 size-[30rem] rounded-full blur-[120px] animate-aurora',
          variant === 'subtle' ? 'opacity-15' : 'opacity-25',
        )}
        style={{
          background: 'radial-gradient(circle, var(--accent), transparent 65%)',
          animationDelay: '-11s',
        }}
      />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,var(--background)_100%)]" />
    </div>
  )
}

/** Thin top-to-bottom fade used to blend sections into each other. */
export function SectionGlow({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent',
        className,
      )}
    />
  )
}
