import Link from 'next/link'

import type { OmnitrixWatch } from '@/lib/types'
import { TiltCard } from '@/components/shared/tilt-card'
import { StatBar } from '@/components/shared/stat-bar'
import { OmnitrixMark } from '@/components/shared/omnitrix-mark'

export function WatchCard({ watch }: { watch: OmnitrixWatch }) {
  return (
    <TiltCard glow={watch.color} intensity={7} className="group h-full rounded-2xl">
      <Link
        href={`/watches/${watch.slug}`}
        className="glass-panel relative flex h-full flex-col gap-5 rounded-2xl p-6 focus-visible:outline-2 focus-visible:outline-offset-2 overflow-hidden"
        style={{ outlineColor: watch.color }}
      >
        <div className="flex items-start justify-between gap-4 z-10">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[0.65rem] tracking-[0.22em] text-muted-foreground uppercase">
              {watch.generation}
            </span>
            <h3 className="font-display text-xl leading-tight text-white group-hover:text-primary transition-colors">
              {watch.name}
            </h3>
            <span className="text-xs text-muted-foreground">{watch.era}</span>
          </div>

          <OmnitrixMark
            className="shrink-0 transition-transform duration-700 group-hover:rotate-90"
            color={watch.color}
            size={40}
          />
        </div>

        {/* Watch Image Showcase Area */}
        <div
          className="relative flex h-40 w-full items-center justify-center rounded-xl border bg-black/40 p-3 overflow-hidden transition-all duration-500 group-hover:scale-[1.02]"
          style={{
            borderColor: `color-mix(in oklab, ${watch.color} 35%, transparent)`,
            boxShadow: `inset 0 0 35px color-mix(in oklab, ${watch.color} 20%, transparent)`,
          }}
        >
          <div
            aria-hidden
            className="absolute inset-0 opacity-30 transition-opacity duration-500 group-hover:opacity-50"
            style={{
              background: `radial-gradient(circle at center, ${watch.color} 0%, transparent 70%)`,
            }}
          />

          {watch.image ? (
            <img
              src={watch.image}
              alt={watch.name}
              className="max-h-full max-w-full object-contain filter drop-shadow-[0_0_15px_rgba(0,0,0,0.9)] transition-transform duration-500 group-hover:scale-110"
              loading="lazy"
            />
          ) : (
            <OmnitrixMark color={watch.color} size={64} />
          )}
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground text-pretty line-clamp-3 z-10">{watch.summary}</p>

        <div className="mt-auto flex flex-col gap-3 border-t border-border/60 pt-4 z-10">
          <StatBar label="Reliability" value={watch.reliability} color={watch.color} />
          <div className="flex items-baseline justify-between">
            <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Unlocked forms</span>
            <span className="font-mono text-sm font-semibold tabular-nums" style={{ color: watch.color }}>
              {watch.unlockedAliens}
            </span>
          </div>
        </div>
      </Link>
    </TiltCard>
  )
}
