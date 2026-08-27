'use client'

import { useState } from 'react'
import { PageShell } from '@/components/shared/page-shell'
import { CharacterCard } from '@/components/cards/character-card'
import { characters } from '@/lib/data/characters'
import { Button } from '@/components/ui/button'

const ROLES = ['All', 'Hero', 'Ally', 'Villain', 'Anti-Hero', 'Mentor']

export default function CharactersPage() {
  const [selectedRole, setSelectedRole] = useState('All')

  const filteredCharacters = selectedRole === 'All'
    ? characters
    : characters.filter((c) => c.role === selectedRole)

  return (
    <PageShell
      title="Characters Codex Directory"
      description="Heroes, allies, villains, and intergalactic mentors across the Ben 10 multiverse."
    >
      {/* Role Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-8 justify-center sm:justify-start">
        {ROLES.map((role) => (
          <button
            key={role}
            type="button"
            onClick={() => setSelectedRole(role)}
            className={`rounded-full px-4 py-2 text-xs font-mono transition-all ${
              selectedRole === role
                ? 'bg-primary text-primary-foreground font-semibold shadow-[0_0_15px_rgba(0,255,102,0.4)]'
                : 'bg-surface border border-white/10 text-muted-foreground hover:border-white/30 hover:text-white'
            }`}
          >
            {role}
          </button>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {filteredCharacters.map((c) => (
          <CharacterCard key={c.id} character={c} />
        ))}
      </div>
    </PageShell>
  )
}
