import Link from 'next/link'

import type { Character } from '@/lib/types'
import { TiltCard } from '@/components/shared/tilt-card'
import { Badge } from '@/components/ui/badge'

const roleTone: Record<Character['role'], string> = {
  Hero: 'border-primary/40 text-primary',
  Ally: 'border-secondary/40 text-secondary',
  Villain: 'border-destructive/40 text-destructive',
  'Anti-Hero': 'border-accent/40 text-accent',
  Mentor: 'border-border text-muted-foreground',
}

export function CharacterCard({ character }: { character: Character }) {
  const initials = character.name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')

  return (
    <TiltCard glow={character.color} intensity={6} className="group h-full rounded-2xl">
      <Link
        href={`/characters/${character.slug}`}
        className="glass-panel flex h-full flex-col gap-4 rounded-2xl p-5 focus-visible:outline-2 focus-visible:outline-offset-2 overflow-hidden"
        style={{ outlineColor: character.color }}
      >
        {/* Character Portrait Showcase */}
        <div
          className="relative flex h-44 w-full items-center justify-center rounded-xl border bg-black/40 p-2 overflow-hidden transition-all duration-500 group-hover:scale-[1.02]"
          style={{
            borderColor: `color-mix(in oklab, ${character.color} 35%, transparent)`,
            boxShadow: `inset 0 0 30px color-mix(in oklab, ${character.color} 15%, transparent)`,
          }}
        >
          <div
            aria-hidden
            className="absolute inset-0 opacity-25 transition-opacity duration-500 group-hover:opacity-45"
            style={{
              background: `radial-gradient(circle at center, ${character.color} 0%, transparent 70%)`,
            }}
          />

          {character.image ? (
            <img
              src={character.image}
              alt={character.name}
              className="max-h-full max-w-full object-contain filter drop-shadow-[0_0_12px_rgba(0,0,0,0.8)] transition-transform duration-500 group-hover:scale-110"
              loading="lazy"
            />
          ) : (
            <span
              className="flex size-14 items-center justify-center rounded-full border font-display text-base font-semibold"
              style={{
                borderColor: `color-mix(in oklab, ${character.color} 45%, transparent)`,
                background: `color-mix(in oklab, ${character.color} 14%, transparent)`,
                color: character.color,
              }}
            >
              {initials}
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          <span
            aria-hidden
            className="size-3 rounded-full shrink-0 shadow-[0_0_10px_currentColor]"
            style={{ background: character.color, color: character.color }}
          />

          <div className="flex min-w-0 flex-col gap-0.5">
            <h3 className="truncate font-display text-lg leading-tight text-white group-hover:text-primary transition-colors">
              {character.name}
            </h3>
            <span className="truncate text-xs text-muted-foreground">{character.affiliation}</span>
          </div>
        </div>

        <p className="line-clamp-3 text-xs leading-relaxed text-muted-foreground text-pretty">{character.bio}</p>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-border/60 pt-3">
          <Badge variant="outline" className={`text-[0.65rem] tracking-wider uppercase ${roleTone[character.role]}`}>
            {character.role}
          </Badge>
          <span className="truncate font-mono text-[0.65rem] text-muted-foreground">{character.species}</span>
        </div>
      </Link>
    </TiltCard>
  )
}
