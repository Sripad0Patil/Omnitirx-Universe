import Link from 'next/link'
import { ArrowUpRight, Globe2 } from 'lucide-react'

import type { Alien } from '@/lib/types'
import { TiltCard } from '@/components/shared/tilt-card'
import { Badge } from '@/components/ui/badge'

/** Holographic dossier card for a single alien transformation. */
export function AlienCard({ alien, priority = false }: { alien: Alien; priority?: boolean }) {
  const topStat = Object.entries(alien.stats).sort((a, b) => b[1] - a[1])[0]

  return (
    <TiltCard glow={alien.color} className="group h-full rounded-2xl">
      <Link
        href={`/aliens/${alien.slug}`}
        className="glass-panel relative flex h-full flex-col gap-4 rounded-2xl p-5 transition-colors duration-500 hover:border-transparent focus-visible:outline-2 focus-visible:outline-offset-2 overflow-hidden"
        style={{ outlineColor: alien.color }}
      >
        <span
          aria-hidden
          className="absolute inset-x-5 top-0 h-px opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: `linear-gradient(90deg, transparent, ${alien.color}, transparent)` }}
        />

        {/* Top Header & Category */}
        <div className="flex items-center justify-between gap-3 z-10">
          <Badge
            variant="outline"
            className="shrink-0 border-border/70 font-mono text-[0.65rem] tracking-widest uppercase backdrop-blur-md"
            style={{ borderColor: `color-mix(in oklab, ${alien.color} 40%, transparent)` }}
          >
            {alien.category}
          </Badge>
          <span className="font-mono text-[0.65rem] text-muted-foreground uppercase tracking-wider">{alien.debut.split('·')[0]}</span>
        </div>

        {/* Holographic Alien Image Showcase Box */}
        <div
          className="relative flex h-48 w-full items-center justify-center rounded-xl border bg-black/40 p-2 overflow-hidden transition-all duration-500 group-hover:scale-[1.02]"
          style={{
            borderColor: `color-mix(in oklab, ${alien.color} 35%, transparent)`,
            boxShadow: `inset 0 0 30px color-mix(in oklab, ${alien.color} 15%, transparent)`,
          }}
        >
          <div
            aria-hidden
            className="absolute inset-0 opacity-25 transition-opacity duration-500 group-hover:opacity-45"
            style={{
              background: `radial-gradient(circle at center, ${alien.color} 0%, transparent 70%)`,
            }}
          />

          {alien.image ? (
            <div className="relative size-full flex items-center justify-center p-2">
              <img
                src={alien.image}
                alt={alien.name}
                className="max-h-full max-w-full object-contain filter drop-shadow-[0_0_12px_rgba(0,0,0,0.8)] transition-transform duration-500 group-hover:scale-110"
                loading={priority ? 'eager' : 'lazy'}
              />
            </div>
          ) : (
            <span className="font-display text-2xl font-bold" style={{ color: alien.color }}>
              {alien.name.slice(0, 2).toUpperCase()}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-1.5 z-10">
          <h3 className="font-display text-xl leading-tight tracking-wide text-white group-hover:text-primary transition-colors">
            {alien.name}
          </h3>
          <p className="text-xs leading-relaxed text-muted-foreground line-clamp-2">{alien.tagline}</p>
        </div>

        <dl className="mt-auto flex flex-col gap-2 border-t border-border/60 pt-3 text-xs z-10">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Globe2 className="size-3.5 shrink-0" aria-hidden />
            <dt className="sr-only">Homeworld</dt>
            <dd className="truncate">
              {alien.species} · {alien.homeworld}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="font-mono tracking-widest text-muted-foreground uppercase text-[10px]">Peak {topStat[0]}</dt>
            <dd className="font-mono font-semibold tabular-nums" style={{ color: alien.color }}>
              {topStat[1]}
            </dd>
          </div>
        </dl>

        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors group-hover:text-foreground z-10">
          Open dossier
          <ArrowUpRight
            className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden
          />
        </span>
      </Link>
    </TiltCard>
  )
}
