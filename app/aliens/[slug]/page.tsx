import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ShieldAlert, Sparkles } from 'lucide-react'

import { aliens, getAlienBySlug } from '@/lib/data/aliens'
import { AmbientBackground } from '@/components/shared/ambient-background'
import { Reveal } from '@/components/shared/reveal'
import { StatBar } from '@/components/shared/stat-bar'
import { AlienCard } from '@/components/cards/alien-card'
import { Badge } from '@/components/ui/badge'

interface PageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return aliens.map((alien) => ({ slug: alien.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const alien = getAlienBySlug(slug)

  if (!alien) return { title: 'Unknown form' }

  return {
    title: alien.name,
    description: `${alien.name} — ${alien.species} from ${alien.homeworld}. ${alien.tagline}`,
    alternates: { canonical: `/aliens/${alien.slug}` },
    openGraph: {
      title: `${alien.name} · Omnitrix Archive`,
      description: alien.tagline,
    },
  }
}

export default async function AlienDetailPage({ params }: PageProps) {
  const { slug } = await params
  const alien = getAlienBySlug(slug)

  if (!alien) notFound()

  const related = aliens.filter((a) => a.category === alien.category && a.id !== alien.id).slice(0, 4)

  const statEntries = [
    { label: 'Strength', value: alien.stats.strength },
    { label: 'Speed', value: alien.stats.speed },
    { label: 'Intelligence', value: alien.stats.intelligence },
    { label: 'Durability', value: alien.stats.durability },
    { label: 'Energy', value: alien.stats.energy },
  ]

  return (
    <article className="relative">
      <section className="relative overflow-hidden border-b border-border/60 px-4 pt-32 pb-16 sm:px-6 lg:px-8 lg:pt-40">
        <AmbientBackground variant="subtle" />
        <div
          aria-hidden
          className="absolute -top-24 left-1/2 size-[38rem] -translate-x-1/2 rounded-full blur-[140px] opacity-30"
          style={{ background: `radial-gradient(circle, ${alien.color}, transparent 65%)` }}
        />

        <div className="relative mx-auto flex max-w-7xl flex-col gap-10">
          <Link
            href="/aliens"
            className="inline-flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden />
            Back to codex
          </Link>

          <div className="grid gap-10 lg:grid-cols-[1fr_22rem_20rem] lg:items-center">
            <Reveal className="flex flex-col gap-6">
              <div className="flex flex-wrap items-center gap-3">
                <Badge
                  variant="outline"
                  className="font-mono text-[0.65rem] tracking-widest uppercase"
                  style={{ borderColor: `color-mix(in oklab, ${alien.color} 45%, transparent)`, color: alien.color }}
                >
                  {alien.category}
                </Badge>
                <span className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
                  {alien.debut}
                </span>
              </div>

              <h1
                className="text-5xl leading-[1.02] text-balance sm:text-6xl lg:text-7xl font-bold font-display"
                style={{ textShadow: `0 0 40px color-mix(in oklab, ${alien.color} 35%, transparent)` }}
              >
                {alien.name}
              </h1>

              <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">{alien.tagline}</p>

              <dl className="flex flex-wrap gap-x-10 gap-y-4 border-t border-border/60 pt-6">
                <div className="flex flex-col gap-1">
                  <dt className="font-mono text-[0.65rem] tracking-[0.18em] text-muted-foreground uppercase">
                    Species
                  </dt>
                  <dd className="font-display text-base text-white">{alien.species}</dd>
                </div>
                <div className="flex flex-col gap-1">
                  <dt className="font-mono text-[0.65rem] tracking-[0.18em] text-muted-foreground uppercase">
                    Homeworld
                  </dt>
                  <dd className="font-display text-base text-white">{alien.homeworld}</dd>
                </div>
              </dl>
            </Reveal>

            {/* Middle: Authentic Holographic Character Portrait Card */}
            {alien.image && (
              <Reveal delay={0.06} className="relative flex h-80 sm:h-96 w-full items-center justify-center rounded-3xl border bg-black/60 p-6 shadow-2xl overflow-hidden"
                style={{
                  borderColor: `color-mix(in oklab, ${alien.color} 45%, transparent)`,
                  boxShadow: `0 0 50px color-mix(in oklab, ${alien.color} 25%, transparent)`,
                }}
              >
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-40 animate-pulse"
                  style={{
                    background: `radial-gradient(circle at center, ${alien.color} 0%, transparent 75%)`,
                  }}
                />
                <img
                  src={alien.image}
                  alt={alien.name}
                  className="relative z-10 max-h-full max-w-full object-contain filter drop-shadow-[0_0_25px_rgba(0,0,0,0.95)] transition-transform duration-700 hover:scale-105"
                />
              </Reveal>
            )}

            <Reveal
              direction="left"
              delay={0.12}
              className="glass-panel flex flex-col gap-4 rounded-2xl p-6"
            >
              <h2 className="font-mono text-[0.7rem] tracking-[0.2em] text-muted-foreground uppercase">
                Combat telemetry
              </h2>
              {statEntries.map((stat) => (
                <StatBar key={stat.label} label={stat.label} value={stat.value} color={alien.color} />
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <Reveal className="flex flex-col gap-5">
            <h2 className="text-2xl sm:text-3xl">Field analysis</h2>
            <p className="text-base leading-relaxed text-muted-foreground text-pretty">{alien.description}</p>
          </Reveal>

          <div className="flex flex-col gap-6">
            <Reveal delay={0.08} className="glass-panel flex flex-col gap-4 rounded-2xl p-6">
              <h2 className="inline-flex items-center gap-2 font-display text-base">
                <Sparkles className="size-4 text-primary" aria-hidden />
                Abilities
              </h2>
              <ul className="flex flex-col gap-2.5">
                {alien.abilities.map((ability) => (
                  <li key={ability} className="flex items-start gap-2.5 text-sm leading-relaxed">
                    <span
                      aria-hidden
                      className="mt-1.5 size-1.5 shrink-0 rounded-full"
                      style={{ background: alien.color, boxShadow: `0 0 8px ${alien.color}` }}
                    />
                    {ability}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.16} className="glass-panel flex flex-col gap-4 rounded-2xl p-6">
              <h2 className="inline-flex items-center gap-2 font-display text-base">
                <ShieldAlert className="size-4 text-destructive" aria-hidden />
                Known weaknesses
              </h2>
              <ul className="flex flex-col gap-2.5">
                {alien.weaknesses.map((weakness) => (
                  <li key={weakness} className="flex items-start gap-2.5 text-sm leading-relaxed">
                    <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-destructive" />
                    {weakness}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        {related.length > 0 ? (
          <section className="mt-20 flex flex-col gap-8" aria-labelledby="related-heading">
            <h2 id="related-heading" className="text-2xl sm:text-3xl">
              Other {alien.category} forms
            </h2>
            <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item) => (
                <li key={item.id}>
                  <AlienCard alien={item} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </article>
  )
}
