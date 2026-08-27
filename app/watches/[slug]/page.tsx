import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Cpu, ShieldCheck, Zap, Layers, Check } from 'lucide-react'

import { PageShell } from '@/components/shared/page-shell'
import { watches, getWatchBySlug } from '@/lib/data/watches'
import { StatBar } from '@/components/shared/stat-bar'
import { Badge } from '@/components/ui/badge'
import { OmnitrixMark } from '@/components/shared/omnitrix-mark'

export async function generateStaticParams() {
  return watches.map((w) => ({
    slug: w.slug,
  }))
}

export default async function WatchDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const watch = getWatchBySlug(slug)

  if (!watch) {
    notFound()
  }

  return (
    <PageShell title={watch.name} description={`${watch.generation} Hardware Dossier • ${watch.era}`}>
      <div className="flex flex-col gap-8 max-w-5xl mx-auto">
        <Link
          href="/watches"
          className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft className="size-4" />
          <span>Back to Hardware Catalog</span>
        </Link>

        <div
          className="relative rounded-3xl border border-white/15 bg-surface/80 p-6 sm:p-10 backdrop-blur-xl shadow-2xl overflow-hidden grid lg:grid-cols-[1fr_22rem] gap-10 items-center"
          style={{ boxShadow: `0 0 60px ${watch.color}22` }}
        >
          <div
            className="pointer-events-none absolute -top-32 -right-32 size-80 rounded-full opacity-20 blur-3xl"
            style={{ background: watch.color }}
          />

          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <Badge className="font-mono text-xs" style={{ background: watch.color, color: '#000' }}>
                {watch.generation}
              </Badge>
              <span className="font-mono text-xs text-muted-foreground">{watch.era}</span>
            </div>

            <div className="flex items-center gap-4">
              <OmnitrixMark color={watch.color} size={48} />
              <h1 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">{watch.name}</h1>
            </div>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">{watch.summary}</p>

            <div className="space-y-4 p-6 rounded-2xl bg-black/40 border border-white/10">
              <StatBar label="System Reliability Rating" value={watch.reliability} color={watch.color} />
              
              <div className="flex items-center justify-between border-t border-white/10 pt-4">
                <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider">Unlocked DNA Samples</span>
                <span className="font-mono text-lg font-bold" style={{ color: watch.color }}>
                  {watch.unlockedAliens.toLocaleString()} Forms
                </span>
              </div>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-4 flex items-center gap-2">
                <Cpu className="size-4 text-primary" />
                <span>Integrated System Capabilities</span>
              </h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {watch.capabilities.map((cap, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 p-3 text-xs text-white"
                  >
                    <Check className="size-4 shrink-0 text-primary" />
                    <span>{cap}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Image Showcase Box */}
          {watch.image && (
            <div
              className="relative flex h-80 sm:h-96 w-full items-center justify-center rounded-2xl border bg-black/60 p-6 shadow-2xl overflow-hidden"
              style={{
                borderColor: `color-mix(in oklab, ${watch.color} 45%, transparent)`,
                boxShadow: `inset 0 0 40px color-mix(in oklab, ${watch.color} 25%, transparent)`,
              }}
            >
              <div
                aria-hidden
                className="absolute inset-0 opacity-30 animate-pulse"
                style={{
                  background: `radial-gradient(circle at center, ${watch.color} 0%, transparent 75%)`,
                }}
              />
              <img
                src={watch.image}
                alt={watch.name}
                className="relative z-10 max-h-full max-w-full object-contain filter drop-shadow-[0_0_20px_rgba(0,0,0,0.95)] transition-transform duration-500 hover:scale-105"
              />
            </div>
          )}
        </div>
      </div>
    </PageShell>
  )
}
