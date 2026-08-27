'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { Dices, Sparkles, ArrowRight, ShieldAlert, Zap, Globe } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { aliens } from '@/lib/data/aliens'
import { Alien } from '@/lib/types'
import { StatBar } from '@/components/shared/stat-bar'

export function RandomAlienGenerator() {
  const [selectedAlien, setSelectedAlien] = useState<Alien | null>(aliens[0])
  const [isSpinning, setIsSpinning] = useState(false)

  const spinDial = () => {
    if (isSpinning) return
    setIsSpinning(true)

    // Rapid selection animation effect
    let count = 0
    const interval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * aliens.length)
      setSelectedAlien(aliens[randomIndex])
      count++
      if (count >= 12) {
        clearInterval(interval)
        setIsSpinning(false)
      }
    }, 90)
  }

  return (
    <section className="relative my-20 container-page overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-b from-[#0a120c] via-[#050906] to-[#040604] p-8 sm:p-12 shadow-[0_0_80px_rgba(0,255,102,0.15)]">
      {/* Background Grid Accent */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(0,255,102,0.25) 1px, transparent 0)`,
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative z-10 grid gap-8 lg:grid-cols-12 items-center">
        {/* Left Info Column */}
        <div className="lg:col-span-5 flex flex-col gap-5 text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-mono text-primary w-fit">
            <Dices className="size-3.5 animate-spin" />
            <span>RANDOM TRANSLOCATION MATRIX</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Spin The Dial
          </h2>

          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Need an alien form for battle? Activate the Omnitrix randomizer to sample a transformation from the 1,000,912 Codon Stream database.
          </p>

          <Button
            onClick={spinDial}
            disabled={isSpinning}
            size="xl"
            className="w-full sm:w-auto rounded-full px-8 font-semibold text-base shadow-[0_0_30px_rgba(0,255,102,0.5)] transition-all hover:scale-105 active:scale-95"
          >
            <Zap className={`size-5 mr-2 text-primary-foreground ${isSpinning ? 'animate-bounce' : ''}`} />
            <span>{isSpinning ? 'SPINNING MATRIX...' : 'TRANSFORM NOW'}</span>
          </Button>
        </div>

        {/* Right Alien Preview Card */}
        <div className="lg:col-span-7 relative">
          <AnimatePresence mode="wait">
            {selectedAlien && (
              <motion.div
                key={selectedAlien.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="relative rounded-2xl border border-white/15 bg-surface/80 p-6 sm:p-8 backdrop-blur-xl shadow-2xl overflow-hidden grid md:grid-cols-[1fr_12rem] gap-6 items-center"
                style={{
                  boxShadow: `0 0 50px ${selectedAlien.color}33`,
                }}
              >
                {/* Color Glow Overlay */}
                <div
                  className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full opacity-30 blur-3xl"
                  style={{ background: selectedAlien.color }}
                />

                <div className="flex flex-col gap-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className="size-3 rounded-full shadow-lg"
                          style={{ background: selectedAlien.color }}
                        />
                        <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
                          {selectedAlien.category} Class
                        </span>
                      </div>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-wide">
                        {selectedAlien.name}
                      </h3>
                    </div>

                    <Link
                      href={`/aliens/${selectedAlien.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                    >
                      <span>Full Codex File</span>
                      <ArrowRight className="size-4" />
                    </Link>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4 text-xs text-muted-foreground">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground/70 block mb-1">
                        Species & Homeworld
                      </span>
                      <p className="text-sm font-medium text-white">{selectedAlien.species}</p>
                      <p className="text-xs text-primary/90 mt-0.5">{selectedAlien.homeworld}</p>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground/70 block mb-1">
                        Debut Era
                      </span>
                      <p className="text-sm font-medium text-white">{selectedAlien.debut}</p>
                      <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{selectedAlien.tagline}</p>
                    </div>
                  </div>

                  {/* Stats Breakdown */}
                  <div className="space-y-2 pt-2">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground block mb-1">
                      Combat Power Ratings
                    </span>
                    <StatBar label="Strength" value={selectedAlien.stats.strength} color={selectedAlien.color} />
                    <StatBar label="Speed" value={selectedAlien.stats.speed} color={selectedAlien.color} />
                    <StatBar label="Energy" value={selectedAlien.stats.energy} color={selectedAlien.color} />
                  </div>
                </div>

                {/* Right Image Display Box */}
                {selectedAlien.image && (
                  <div
                    className="relative flex h-52 md:h-64 w-full items-center justify-center rounded-xl border bg-black/50 p-3 overflow-hidden"
                    style={{
                      borderColor: `color-mix(in oklab, ${selectedAlien.color} 40%, transparent)`,
                      boxShadow: `inset 0 0 30px color-mix(in oklab, ${selectedAlien.color} 20%, transparent)`,
                    }}
                  >
                    <div
                      aria-hidden
                      className="absolute inset-0 opacity-40"
                      style={{
                        background: `radial-gradient(circle at center, ${selectedAlien.color} 0%, transparent 75%)`,
                      }}
                    />
                    <img
                      src={selectedAlien.image}
                      alt={selectedAlien.name}
                      className="relative z-10 max-h-full max-w-full object-contain filter drop-shadow-[0_0_15px_rgba(0,0,0,0.9)]"
                    />
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
