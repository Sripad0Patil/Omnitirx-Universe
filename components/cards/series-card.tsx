import Link from 'next/link'
import { Star, Clapperboard, Layers } from 'lucide-react'

import type { Series } from '@/lib/types'
import { TiltCard } from '@/components/shared/tilt-card'
import { Badge } from '@/components/ui/badge'

export function SeriesCard({ series, item }: { series?: Series; item?: Series }) {
  const s = series ?? item
  if (!s) return null

  return (
    <TiltCard glow={s.color} intensity={6} className="group h-full rounded-2xl">
      <Link
        href={`/series/${s.slug}`}
        className="glass-panel relative flex h-full flex-col gap-4 rounded-2xl p-5 focus-visible:outline-2 focus-visible:outline-offset-2 overflow-hidden"
        style={{ outlineColor: s.color }}
      >
        <div
          aria-hidden
          className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: `linear-gradient(160deg, color-mix(in oklab, ${s.color} 12%, transparent), transparent 60%)`,
          }}
        />

        <div className="relative flex items-center justify-between gap-3 z-10">
          <span
            className="font-mono text-xs tracking-[0.2em] uppercase font-semibold"
            style={{ color: s.color }}
          >
            {s.years}
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-xs tabular-nums text-muted-foreground">
            <Star className="size-3.5 fill-amber-400 text-amber-400" aria-hidden />
            {s.rating.toFixed(1)}
          </span>
        </div>

        {/* Series Poster/Logo Showcase */}
        {s.image && (
          <div
            className="relative flex h-36 w-full items-center justify-center rounded-xl border bg-black/50 p-3 overflow-hidden transition-all duration-500 group-hover:scale-[1.02] z-10"
            style={{
              borderColor: `color-mix(in oklab, ${s.color} 35%, transparent)`,
              boxShadow: `inset 0 0 30px color-mix(in oklab, ${s.color} 15%, transparent)`,
            }}
          >
            <div
              aria-hidden
              className="absolute inset-0 opacity-25 transition-opacity duration-500 group-hover:opacity-40"
              style={{
                background: `radial-gradient(circle at center, ${s.color} 0%, transparent 70%)`,
              }}
            />
            <img
              src={s.image}
              alt={s.title}
              className="max-h-full max-w-full object-contain filter drop-shadow-[0_0_15px_rgba(0,0,0,0.9)] transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          </div>
        )}

        <div className="relative flex flex-col gap-2 z-10">
          <h3 className="font-display text-xl leading-tight text-white group-hover:text-primary transition-colors">{s.title}</h3>
          <p className="line-clamp-3 text-xs leading-relaxed text-muted-foreground text-pretty">{s.synopsis}</p>
        </div>

        <div className="relative mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border/60 pt-3 text-xs text-muted-foreground z-10">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px]">
            <Clapperboard className="size-3.5 text-primary" aria-hidden />
            {s.episodes} episodes
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px]">
            <Layers className="size-3.5 text-secondary" aria-hidden />
            {s.seasons} seasons
          </span>
        </div>

        <div className="relative flex flex-wrap gap-1.5 z-10">
          {s.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="secondary" className="bg-foreground/5 text-[0.65rem] font-normal">
              {tag}
            </Badge>
          ))}
        </div>
      </Link>
    </TiltCard>
  )
}
