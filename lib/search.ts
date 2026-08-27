import { aliens } from '@/lib/data/aliens'
import { characters } from '@/lib/data/characters'
import { series } from '@/lib/data/series'
import { watches } from '@/lib/data/watches'
import { flatNav } from '@/lib/nav'

export interface SearchEntry {
  id: string
  title: string
  group: 'Aliens' | 'Characters' | 'Series' | 'Watches' | 'Pages'
  href: string
  meta: string
  keywords: string
}

export const searchIndex: SearchEntry[] = [
  ...aliens.map((a) => ({
    id: `alien-${a.slug}`,
    title: a.name,
    group: 'Aliens' as const,
    href: `/aliens/${a.slug}`,
    meta: `${a.species} · ${a.category}`,
    keywords: [a.name, a.species, a.homeworld, a.category, ...a.abilities].join(' ').toLowerCase(),
  })),
  ...characters.map((c) => ({
    id: `character-${c.slug}`,
    title: c.name,
    group: 'Characters' as const,
    href: `/characters/${c.slug}`,
    meta: `${c.role} · ${c.affiliation}`,
    keywords: [c.name, c.role, c.affiliation, c.species, ...c.traits].join(' ').toLowerCase(),
  })),
  ...series.map((s) => ({
    id: `series-${s.slug}`,
    title: s.title,
    group: 'Series' as const,
    href: `/series/${s.slug}`,
    meta: `${s.years} · ${s.episodes} episodes`,
    keywords: [s.title, s.years, ...s.tags].join(' ').toLowerCase(),
  })),
  ...watches.map((w) => ({
    id: `watch-${w.slug}`,
    title: w.name,
    group: 'Watches' as const,
    href: `/watches/${w.slug}`,
    meta: `${w.generation} · ${w.era}`,
    keywords: [w.name, w.generation, w.era, ...w.capabilities].join(' ').toLowerCase(),
  })),
  ...flatNav.map((n) => ({
    id: `page-${n.href}`,
    title: n.label,
    group: 'Pages' as const,
    href: n.href,
    meta: 'Page',
    keywords: `${n.label} ${n.href}`.toLowerCase(),
  })),
]

export function searchAll(query: string, limit = 8): SearchEntry[] {
  const q = query.trim().toLowerCase()
  if (!q) return []
  const terms = q.split(/\s+/)
  return searchIndex
    .map((entry) => {
      let score = 0
      for (const term of terms) {
        if (entry.title.toLowerCase().startsWith(term)) score += 6
        else if (entry.title.toLowerCase().includes(term)) score += 4
        else if (entry.keywords.includes(term)) score += 1
      }
      return { entry, score }
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((r) => r.entry)
}
