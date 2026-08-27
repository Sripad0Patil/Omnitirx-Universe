import type { Metadata } from 'next'

import { aliens } from '@/lib/data/aliens'
import { PageShell } from '@/components/shared/page-shell'
import { AlienExplorer } from '@/components/aliens/alien-explorer'

export const metadata: Metadata = {
  title: 'Alien Codex',
  description:
    'Browse every alien transformation in the Omnitrix: species, homeworld, abilities, weaknesses and combat statistics.',
  alternates: { canonical: '/aliens' },
}

const stats = [
  { label: 'Catalogued forms', value: aliens.length },
  { label: 'Species families', value: new Set(aliens.map((a) => a.species)).size },
  { label: 'Homeworlds mapped', value: new Set(aliens.map((a) => a.homeworld)).size },
]

export default function AliensPage() {
  return (
    <PageShell
      eyebrow="Alien Codex"
      title="Every form the Omnitrix can become"
      description="A live index of catalogued DNA samples. Filter by combat role, sort by raw statistics, and open any dossier for the full breakdown."
      aside={
        <dl className="flex flex-wrap gap-x-10 gap-y-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <dd className="font-display text-2xl font-semibold text-primary tabular-nums">{stat.value}</dd>
              <dt className="font-mono text-[0.65rem] tracking-[0.18em] text-muted-foreground uppercase">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
      }
    >
      <AlienExplorer data={aliens} />
    </PageShell>
  )
}
