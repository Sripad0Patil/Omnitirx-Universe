'use client'

import { useState } from 'react'
import { PageShell } from '@/components/shared/page-shell'
import { timelineEvents } from '@/lib/data/timeline'
import { Sparkles, Calendar, Clock } from 'lucide-react'

export default function TimelinePage() {
  const [activeEra, setActiveEra] = useState<string>('All')

  const eras = ['All', ...Array.from(new Set(timelineEvents.map((e) => e.era)))]

  const filteredEvents = activeEra === 'All'
    ? timelineEvents
    : timelineEvents.filter((e) => e.era === activeEra)

  return (
    <PageShell
      title="Multiverse Canon Timeline Map"
      description="Chronological event log spanning thousands of years across Earth, Galvan Prime, and Vilgaxia."
    >
      {/* Era Selector Filter */}
      <div className="flex flex-wrap gap-2 mb-12 justify-center">
        {eras.map((era) => (
          <button
            key={era}
            type="button"
            onClick={() => setActiveEra(era)}
            className={`rounded-full px-4 py-2 text-xs font-mono transition-all ${
              activeEra === era
                ? 'bg-primary text-primary-foreground font-semibold shadow-[0_0_15px_rgba(0,255,102,0.4)]'
                : 'bg-surface border border-white/10 text-muted-foreground hover:border-white/30 hover:text-white'
            }`}
          >
            {era}
          </button>
        ))}
      </div>

      {/* Timeline Event List */}
      <div className="relative max-w-4xl mx-auto border-l-2 border-primary/30 pl-6 sm:pl-10 space-y-10">
        {filteredEvents.map((item, idx) => (
          <div key={item.id} className="relative group">
            {/* Timeline Node Icon */}
            <div
              className={`absolute -left-[31px] sm:-left-[47px] top-1 size-5 sm:size-6 rounded-full border-4 border-background flex items-center justify-center transition-all ${
                item.highlight
                  ? 'bg-primary shadow-[0_0_15px_rgba(0,255,102,0.8)] scale-125'
                  : 'bg-surface border-primary/50'
              }`}
            />

            {/* Event Card */}
            <div className="rounded-2xl border border-white/10 bg-surface/70 p-6 backdrop-blur-xl transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_30px_rgba(0,255,102,0.1)]">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="font-mono text-xs font-bold text-primary tracking-widest">{item.year}</span>
                <span className="font-mono text-[10px] uppercase text-muted-foreground bg-white/5 border border-white/10 px-2.5 py-0.5 rounded-full">
                  {item.era}
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-white mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  )
}
