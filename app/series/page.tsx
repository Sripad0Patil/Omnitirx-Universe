import Link from 'next/link'
import { PageShell } from '@/components/shared/page-shell'
import { SeriesCard } from '@/components/cards/series-card'
import { series } from '@/lib/data/series'

export default function SeriesPage() {
  return (
    <PageShell
      title="Ben 10 Animated Series Archives"
      description="Six iconic television series and animated sagas spanning over 300 canon episodes and movie specials."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {series.map((s) => (
          <SeriesCard key={s.id} series={s} />
        ))}
      </div>
    </PageShell>
  )
}
