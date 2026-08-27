'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Watch, Cpu, ShieldCheck, Zap, Layers, Check } from 'lucide-react'
import { PageShell } from '@/components/shared/page-shell'
import { WatchCard } from '@/components/cards/watch-card'
import { watches } from '@/lib/data/watches'
import { Button } from '@/components/ui/button'

export default function WatchesPage() {
  const [selectedWatches, setSelectedWatches] = useState<string[]>([watches[0].id, watches[1].id])

  const toggleWatchComparison = (id: string) => {
    if (selectedWatches.includes(id)) {
      if (selectedWatches.length > 1) {
        setSelectedWatches(selectedWatches.filter((w) => w !== id))
      }
    } else {
      if (selectedWatches.length < 3) {
        setSelectedWatches([...selectedWatches, id])
      } else {
        setSelectedWatches([selectedWatches[1], selectedWatches[2], id])
      }
    }
  }

  return (
    <PageShell
      title="Omnitrix Models Hardware Catalog"
      description="Created by Galvan First Thinker Azmuth. Side-by-side spec matrix and evolutionary timeline of all Level 20 tech devices."
    >
      <div className="flex flex-col gap-16">
        {/* Model Cards Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {watches.map((w) => (
            <WatchCard key={w.id} watch={w} />
          ))}
        </div>

        {/* Side-by-Side Comparison Matrix Section */}
        <div id="comparison" className="rounded-3xl border border-white/10 bg-surface/80 p-6 sm:p-10 backdrop-blur-xl shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-mono text-primary w-fit mb-2">
                <Cpu className="size-3.5" />
                <span>SPECIFICATIONS COMPARISON MATRIX</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">Compare Hardware Specs</h2>
            </div>

            <p className="text-xs text-muted-foreground font-mono">
              Select up to 3 models to compare features side-by-side
            </p>
          </div>

          {/* Model Selector Buttons */}
          <div className="flex flex-wrap gap-2 mb-8 pb-6 border-b border-white/10">
            {watches.map((w) => {
              const isSelected = selectedWatches.includes(w.id)
              return (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => toggleWatchComparison(w.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-mono transition-all ${
                    isSelected
                      ? 'border border-primary bg-primary/20 text-white shadow-[0_0_15px_rgba(0,255,102,0.3)]'
                      : 'border border-white/10 bg-background/50 text-muted-foreground hover:border-white/30'
                  }`}
                >
                  <span className="size-2 rounded-full" style={{ background: w.color }} />
                  <span>{w.name}</span>
                  {isSelected && <Check className="size-3 text-primary ml-1" />}
                </button>
              )
            })}
          </div>

          {/* Comparison Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-muted-foreground font-mono uppercase tracking-wider">
                  <th className="py-4 px-4 w-1/4">Hardware Specification</th>
                  {watches
                    .filter((w) => selectedWatches.includes(w.id))
                    .map((w) => (
                      <th key={w.id} className="py-4 px-4 font-display text-sm text-white">
                        <div className="flex items-center gap-2">
                          <span className="size-3 rounded-full" style={{ background: w.color }} />
                          <span>{w.name}</span>
                        </div>
                      </th>
                    ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-sans">
                <tr>
                  <td className="py-4 px-4 font-mono text-muted-foreground">Generation Era</td>
                  {watches
                    .filter((w) => selectedWatches.includes(w.id))
                    .map((w) => (
                      <td key={w.id} className="py-4 px-4 text-white font-medium">
                        {w.era} ({w.generation})
                      </td>
                    ))}
                </tr>

                <tr>
                  <td className="py-4 px-4 font-mono text-muted-foreground">Unlocked Alien Forms</td>
                  {watches
                    .filter((w) => selectedWatches.includes(w.id))
                    .map((w) => (
                      <td key={w.id} className="py-4 px-4 text-primary font-bold font-mono text-sm">
                        {w.unlockedAliens.toLocaleString()} Forms
                      </td>
                    ))}
                </tr>

                <tr>
                  <td className="py-4 px-4 font-mono text-muted-foreground">System Reliability Rating</td>
                  {watches
                    .filter((w) => selectedWatches.includes(w.id))
                    .map((w) => (
                      <td key={w.id} className="py-4 px-4 text-white">
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-24 rounded-full bg-white/10 overflow-hidden">
                            <div
                              className="h-full rounded-full"
                              style={{ width: `${w.reliability}%`, background: w.color }}
                            />
                          </div>
                          <span className="font-mono text-xs text-muted-foreground">{w.reliability}%</span>
                        </div>
                      </td>
                    ))}
                </tr>

                <tr>
                  <td className="py-4 px-4 font-mono text-muted-foreground">Key Capabilities</td>
                  {watches
                    .filter((w) => selectedWatches.includes(w.id))
                    .map((w) => (
                      <td key={w.id} className="py-4 px-4 text-white">
                        <ul className="space-y-1 list-disc list-inside text-muted-foreground text-xs">
                          {w.capabilities.map((cap, i) => (
                            <li key={i} className="text-white/90">{cap}</li>
                          ))}
                        </ul>
                      </td>
                    ))}
                </tr>

                <tr>
                  <td className="py-4 px-4 font-mono text-muted-foreground">Summary Overview</td>
                  {watches
                    .filter((w) => selectedWatches.includes(w.id))
                    .map((w) => (
                      <td key={w.id} className="py-4 px-4 text-muted-foreground text-xs leading-relaxed">
                        {w.summary}
                      </td>
                    ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </PageShell>
  )
}
