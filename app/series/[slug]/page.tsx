import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Star, Clapperboard, Layers, Play } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PageShell } from '@/components/shared/page-shell'
import { series } from '@/lib/data/series'
import { Badge } from '@/components/ui/badge'

export async function generateStaticParams() {
  return series.map((s) => ({
    slug: s.slug,
  }))
}

export default async function SeriesDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const s = series.find((item) => item.slug === slug)

  if (!s) {
    notFound()
  }

  return (
    <PageShell
      title={s.title}
      description={`${s.years} • ${s.episodes} Episodes • ${s.seasons} Seasons`}
    >
      <div className="flex flex-col gap-8 max-w-4xl mx-auto">
        <Link
          href="/series"
          className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft className="size-4" />
          <span>Back to All Series</span>
        </Link>

        {/* Banner Card */}
        <div
          className="relative rounded-3xl border border-white/15 bg-surface/80 p-8 sm:p-12 backdrop-blur-xl shadow-2xl overflow-hidden"
          style={{
            boxShadow: `0 0 60px ${s.color}22`,
          }}
        >
          <div
            className="pointer-events-none absolute -top-32 -right-32 size-80 rounded-full opacity-20 blur-3xl"
            style={{ background: s.color }}
          />

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <Badge className="font-mono text-xs" style={{ background: s.color, color: '#000' }}>
              {s.years}
            </Badge>
            <span className="flex items-center gap-1 font-mono text-xs text-amber-400">
              <Star className="size-3.5 fill-amber-400" />
              <span>{s.rating} / 10 Rating</span>
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-bold text-white mb-4 tracking-tight">
            {s.title}
          </h1>

          <p className="text-base text-muted-foreground leading-relaxed mb-8">{s.synopsis}</p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-6 border-y border-white/10 text-xs">
            <div>
              <span className="font-mono text-muted-foreground uppercase text-[10px] block">Seasons</span>
              <span className="font-display text-lg font-bold text-white">{s.seasons} Seasons</span>
            </div>
            <div>
              <span className="font-mono text-muted-foreground uppercase text-[10px] block">Total Episodes</span>
              <span className="font-display text-lg font-bold text-white">{s.episodes} Episodes</span>
            </div>
            <div>
              <span className="font-mono text-muted-foreground uppercase text-[10px] block">Atmospheric Tone</span>
              <span className="font-display text-lg font-bold text-primary">{s.tone}</span>
            </div>
            <div>
              <span className="font-mono text-muted-foreground uppercase text-[10px] block">Category Tags</span>
              <span className="font-mono text-xs text-white truncate block">{s.tags.join(', ')}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button render={<Link href="/watch-tv" />} size="lg" className="rounded-full font-semibold px-6">
              <Play className="size-4 mr-2 fill-current" />
              <span>Watch Live Stream</span>
            </Button>
          </div>
        </div>
      </div>
    </PageShell>
  )
}
