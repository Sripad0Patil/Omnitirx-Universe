'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'
import { CornerDownLeft, Search } from 'lucide-react'

import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { searchAll, type SearchEntry } from '@/lib/search'
import { cn } from '@/lib/utils'

const QUICK_LINKS: SearchEntry[] = [
  { id: 'q1', title: 'Aliens', group: 'Pages', href: '/aliens', meta: 'Browse the codex', keywords: '' },
  { id: 'q2', title: 'Watch TV', group: 'Pages', href: '/watch-tv', meta: 'Live channel', keywords: '' },
  { id: 'q3', title: 'Omnitrix Watches', group: 'Pages', href: '/watches', meta: 'Hardware', keywords: '' },
  { id: 'q4', title: 'Community', group: 'Pages', href: '/community', meta: 'Feed & leaderboard', keywords: '' },
]

export function SearchDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const router = useRouter()
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)

  const results = useMemo(() => (query ? searchAll(query, 8) : QUICK_LINKS), [query])

  useEffect(() => {
    setActive(0)
  }, [query])

  useEffect(() => {
    if (!open) setQuery('')
  }, [open])

  const go = (entry: SearchEntry) => {
    onOpenChange(false)
    router.push(entry.href)
  }

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing || event.keyCode === 229) return
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActive((i) => (i + 1) % Math.max(results.length, 1))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActive((i) => (i - 1 + results.length) % Math.max(results.length, 1))
    } else if (event.key === 'Enter' && results[active]) {
      event.preventDefault()
      go(results[active])
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="top-[12%] max-w-xl translate-y-0 gap-0 overflow-hidden rounded-2xl p-0 glass-strong sm:max-w-xl"
      >
        <DialogTitle className="sr-only">Search Omnitrix Universe</DialogTitle>
        <DialogDescription className="sr-only">
          Search aliens, characters, series, watches and pages.
        </DialogDescription>

        <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
          <Search className="size-4 shrink-0 text-primary" aria-hidden />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Search aliens, series, characters…"
            aria-label="Search"
            className="w-full bg-transparent text-base outline-none placeholder:text-muted-foreground"
          />
          <kbd className="hidden shrink-0 rounded border border-border px-1.5 py-0.5 font-mono text-[0.65rem] text-muted-foreground sm:block">
            ESC
          </kbd>
        </div>

        <ul className="max-h-[min(60vh,26rem)] overflow-y-auto p-2" role="listbox">
          {results.length === 0 ? (
            <li className="px-3 py-10 text-center text-sm text-muted-foreground">
              No results for “{query}”.
            </li>
          ) : (
            results.map((entry, index) => (
              <li key={entry.id}>
                <button
                  type="button"
                  role="option"
                  aria-selected={index === active}
                  onMouseEnter={() => setActive(index)}
                  onClick={() => go(entry)}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors',
                    index === active ? 'bg-primary/12 text-foreground' : 'hover:bg-muted/60',
                  )}
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-border bg-surface font-mono text-[0.65rem] text-primary uppercase">
                    {entry.group.slice(0, 2)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium">{entry.title}</span>
                    <span className="block truncate text-xs text-muted-foreground">{entry.meta}</span>
                  </span>
                  {index === active ? (
                    <CornerDownLeft className="size-3.5 shrink-0 text-muted-foreground" aria-hidden />
                  ) : null}
                </button>
              </li>
            ))
          )}
        </ul>
      </DialogContent>
    </Dialog>
  )
}
