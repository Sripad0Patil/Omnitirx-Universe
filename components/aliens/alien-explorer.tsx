'use client'

import { useDeferredValue, useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Search, SlidersHorizontal, X } from 'lucide-react'

import type { Alien, AlienCategory } from '@/lib/types'
import { ALIEN_CATEGORIES } from '@/lib/data/aliens'
import { AlienCard } from '@/components/cards/alien-card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type SortKey = 'name' | 'strength' | 'speed' | 'energy'

const sortOptions: { key: SortKey; label: string }[] = [
  { key: 'name', label: 'A–Z' },
  { key: 'strength', label: 'Strength' },
  { key: 'speed', label: 'Speed' },
  { key: 'energy', label: 'Energy' },
]

export function AlienExplorer({ data }: { data: Alien[] }) {
  const reduce = useReducedMotion()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<AlienCategory | 'All'>('All')
  const [sort, setSort] = useState<SortKey>('name')

  const deferredQuery = useDeferredValue(query)

  const results = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase()

    const filtered = data.filter((alien) => {
      const matchesCategory = category === 'All' || alien.category === category
      if (!matchesCategory) return false
      if (!q) return true
      return (
        alien.name.toLowerCase().includes(q) ||
        alien.species.toLowerCase().includes(q) ||
        alien.homeworld.toLowerCase().includes(q) ||
        alien.abilities.some((ability) => ability.toLowerCase().includes(q))
      )
    })

    return [...filtered].sort((a, b) => {
      if (sort === 'name') return a.name.localeCompare(b.name)
      return b.stats[sort] - a.stats[sort]
    })
  }, [category, data, deferredQuery, sort])

  const isFiltered = category !== 'All' || query.trim().length > 0

  return (
    <div className="flex flex-col gap-8">
      <div className="glass-panel flex flex-col gap-5 rounded-2xl p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <Input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search species, homeworld, ability…"
              aria-label="Search aliens"
              className="h-11 rounded-full border-border/70 bg-background/60 pl-9"
            />
          </div>

          <div className="flex items-center gap-2">
            <SlidersHorizontal className="size-4 shrink-0 text-muted-foreground" aria-hidden />
            <span className="sr-only" id="sort-label">
              Sort aliens by
            </span>
            <div role="group" aria-labelledby="sort-label" className="flex flex-wrap gap-1.5">
              {sortOptions.map((option) => (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => setSort(option.key)}
                  aria-pressed={sort === option.key}
                  className={cn(
                    'rounded-full border px-3 py-1.5 text-xs font-medium transition-colors',
                    sort === option.key
                      ? 'border-primary/50 bg-primary/15 text-primary'
                      : 'border-border/70 text-muted-foreground hover:border-primary/40 hover:text-foreground',
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 border-t border-border/60 pt-4">
          {(['All', ...ALIEN_CATEGORIES] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={cn(
                'relative rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors',
                category === item ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {category === item ? (
                <motion.span
                  layoutId="alien-category-pill"
                  className="absolute inset-0 rounded-full bg-primary"
                  transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 30 }}
                />
              ) : null}
              <span className="relative">{item}</span>
            </button>
          ))}

          {isFiltered ? (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setQuery('')
                setCategory('All')
              }}
              className="ml-auto h-8 gap-1.5 text-xs text-muted-foreground"
            >
              <X className="size-3.5" aria-hidden />
              Reset
            </Button>
          ) : null}
        </div>
      </div>

      <p aria-live="polite" className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
        {results.length} {results.length === 1 ? 'form' : 'forms'} online
      </p>

      {results.length === 0 ? (
        <div className="glass-panel flex flex-col items-center gap-3 rounded-2xl px-6 py-16 text-center">
          <p className="font-display text-lg">No signal detected</p>
          <p className="max-w-sm text-sm text-muted-foreground text-pretty">
            The Omnitrix has no record matching that scan. Try a different keyword or clear the filters.
          </p>
        </div>
      ) : (
        <motion.ul
          layout={!reduce}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {results.map((alien) => (
              <motion.li
                key={alien.id}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <AlienCard alien={alien} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )}
    </div>
  )
}
