import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Shield, User, Globe, Sparkles } from 'lucide-react'
import { PageShell } from '@/components/shared/page-shell'
import { characters } from '@/lib/data/characters'
import { Badge } from '@/components/ui/badge'

export async function generateStaticParams() {
  return characters.map((c) => ({
    slug: c.slug,
  }))
}

export default async function CharacterDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const character = characters.find((c) => c.slug === slug)

  if (!character) {
    notFound()
  }

  return (
    <PageShell title={character.name} description={`${character.role} • ${character.affiliation}`}>
      <div className="flex flex-col gap-8 max-w-4xl mx-auto">
        <Link
          href="/characters"
          className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft className="size-4" />
          <span>Back to All Characters</span>
        </Link>

        <div
          className="relative rounded-3xl border border-white/15 bg-surface/80 p-6 sm:p-10 backdrop-blur-xl shadow-2xl overflow-hidden grid lg:grid-cols-[1fr_20rem] gap-8 items-center"
          style={{ boxShadow: `0 0 60px ${character.color}22` }}
        >
          <div
            className="pointer-events-none absolute -top-32 -right-32 size-80 rounded-full opacity-20 blur-3xl"
            style={{ background: character.color }}
          />

          <div>
            <div className="flex items-center gap-3 mb-4">
              <Badge className="font-mono text-xs" style={{ background: character.color, color: '#000' }}>
                {character.role}
              </Badge>
              <span className="font-mono text-xs text-muted-foreground">{character.species}</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-6">{character.name}</h1>

            <div className="grid sm:grid-cols-2 gap-6 my-6 p-6 rounded-2xl bg-background/50 border border-white/5 text-xs text-muted-foreground">
              <div>
                <span className="font-mono text-[10px] uppercase text-muted-foreground block mb-1">Affiliation</span>
                <span className="font-semibold text-sm text-white">{character.affiliation}</span>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase text-muted-foreground block mb-1">First Appearance</span>
                <span className="font-semibold text-sm text-white">{character.firstAppearance}</span>
              </div>
            </div>

            <p className="text-base text-muted-foreground leading-relaxed mb-6">{character.bio}</p>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-3">Key Personality & Powers</h3>
              <div className="flex flex-wrap gap-2">
                {character.traits.map((trait, idx) => (
                  <span
                    key={idx}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-mono text-white"
                  >
                    {trait}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {character.image && (
            <div
              className="relative flex h-80 sm:h-96 w-full items-center justify-center rounded-2xl border bg-black/60 p-4 shadow-xl overflow-hidden"
              style={{
                borderColor: `color-mix(in oklab, ${character.color} 40%, transparent)`,
                boxShadow: `inset 0 0 35px color-mix(in oklab, ${character.color} 20%, transparent)`,
              }}
            >
              <div
                aria-hidden
                className="absolute inset-0 opacity-30 animate-pulse"
                style={{
                  background: `radial-gradient(circle at center, ${character.color} 0%, transparent 75%)`,
                }}
              />
              <img
                src={character.image}
                alt={character.name}
                className="relative z-10 max-h-full max-w-full object-contain filter drop-shadow-[0_0_20px_rgba(0,0,0,0.9)] transition-transform duration-500 hover:scale-105"
              />
            </div>
          )}
        </div>
      </div>
    </PageShell>
  )
}
