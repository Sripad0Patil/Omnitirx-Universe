'use client'

import { useState } from 'react'
import Link from 'next/link'
import { PageShell } from '@/components/shared/page-shell'
import { ShieldCheck, Heart, Sparkles, User, Award, Activity, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { aliens } from '@/lib/data/aliens'
import { characters } from '@/lib/data/characters'
import { AlienCard } from '@/components/cards/alien-card'
import { CharacterCard } from '@/components/cards/character-card'

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<'aliens' | 'characters' | 'activity'>('aliens')

  const savedAliens = aliens.slice(0, 3)
  const savedCharacters = characters.slice(0, 2)

  return (
    <PageShell
      title="Agent Clearance Dashboard"
      description="Manage your saved Codon dossiers, bookmarked alien forms, and multiverse achievements."
    >
      <div className="flex flex-col gap-10 max-w-5xl mx-auto">
        {/* Profile Header Banner */}
        <div className="relative rounded-3xl border border-primary/30 bg-surface/90 p-8 backdrop-blur-xl shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="size-20 rounded-2xl bg-gradient-to-br from-primary via-emerald-500 to-cyan-500 flex items-center justify-center shadow-[0_0_30px_rgba(0,255,102,0.4)]">
              <User className="size-10 text-black" />
            </div>

            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-display text-2xl font-bold text-white">Agent Ben Tennyson</span>
                <span className="rounded-full bg-primary/20 border border-primary/40 px-2.5 py-0.5 text-[10px] font-mono text-primary uppercase">
                  Level 10 Plumber
                </span>
              </div>
              <p className="text-xs text-muted-foreground font-mono">ID: Galvan-Core-99420 • Master Control Granted</p>
            </div>
          </div>

          <Button
            render={<Link href="/login" />}
            variant="outline"
            size="sm"
            className="rounded-full border-red-500/40 text-red-400 hover:bg-red-500/10 shrink-0"
          >
            <LogOut className="size-3.5 mr-1" />
            <span>Sign Out</span>
          </Button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-white/10 text-sm font-mono gap-6">
          <button
            type="button"
            onClick={() => setActiveTab('aliens')}
            className={`pb-3 transition-all ${
              activeTab === 'aliens'
                ? 'border-b-2 border-primary text-primary font-bold'
                : 'text-muted-foreground hover:text-white'
            }`}
          >
            Saved Aliens ({savedAliens.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('characters')}
            className={`pb-3 transition-all ${
              activeTab === 'characters'
                ? 'border-b-2 border-primary text-primary font-bold'
                : 'text-muted-foreground hover:text-white'
            }`}
          >
            Saved Characters ({savedCharacters.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('activity')}
            className={`pb-3 transition-all ${
              activeTab === 'activity'
                ? 'border-b-2 border-primary text-primary font-bold'
                : 'text-muted-foreground hover:text-white'
            }`}
          >
            Activity Log
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'aliens' && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {savedAliens.map((alien) => (
              <AlienCard key={alien.id} alien={alien} />
            ))}
          </div>
        )}

        {activeTab === 'characters' && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {savedCharacters.map((c) => (
              <CharacterCard key={c.id} character={c} />
            ))}
          </div>
        )}

        {activeTab === 'activity' && (
          <div className="rounded-2xl border border-white/10 bg-surface/60 p-6 space-y-4 text-xs font-mono">
            <div className="flex items-center justify-between py-2 border-b border-white/5">
              <span className="text-white">Unlocked Master Control clearance</span>
              <span className="text-muted-foreground">Today, 14:22</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-white/5">
              <span className="text-white">Saved Heatblast codex dossier to favorites</span>
              <span className="text-muted-foreground">Yesterday</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-white">Completed alien generator spin diagnostic</span>
              <span className="text-muted-foreground">3 days ago</span>
            </div>
          </div>
        )}
      </div>
    </PageShell>
  )
}
