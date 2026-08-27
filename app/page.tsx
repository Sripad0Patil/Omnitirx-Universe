import Link from 'next/link'
import { ArrowRight, Sparkles, Tv, Shield, Clock, Award, Users, BookOpen, Layers } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Omnitrix3DHero } from '@/components/home/omnitrix-3d-hero'
import { RandomAlienGenerator } from '@/components/home/random-alien-generator'
import { AlienCard } from '@/components/cards/alien-card'
import { SeriesCard } from '@/components/cards/series-card'
import { WatchCard } from '@/components/cards/watch-card'
import { CharacterCard } from '@/components/cards/character-card'
import { SectionHeading } from '@/components/shared/section-heading'
import { Reveal } from '@/components/shared/reveal'
import { aliens } from '@/lib/data/aliens'
import { series } from '@/lib/data/series'
import { watches } from '@/lib/data/watches'
import { characters } from '@/lib/data/characters'
import { communityPosts } from '@/lib/data/community'
import { timelineEvents } from '@/lib/data/timeline'

export default function HomePage() {
  const featuredAliens = aliens.slice(0, 6)
  const featuredSeries = series.slice(0, 3)
  const featuredWatches = watches.slice(0, 3)
  const featuredCharacters = characters.slice(0, 4)
  const highlightTimeline = timelineEvents.slice(0, 4)

  return (
    <div className="flex flex-col gap-16 md:gap-24 overflow-hidden pb-12">
      {/* 3D Omnitrix Hero Section */}
      <Omnitrix3DHero />

      {/* Popular Aliens Codex Grid */}
      <section className="container-page">
        <Reveal>
          <SectionHeading
            badge="DNA Codon Stream"
            title="Popular Alien Transformations"
            description="Explore the universe's most powerful planetary transformations, complete with battle statistics, weakness analysis, and homeworld logs."
            action={{ label: 'View all 24 Aliens', href: '/aliens' }}
          />
        </Reveal>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredAliens.map((alien, i) => (
            <Reveal key={alien.id} delay={i * 0.08}>
              <AlienCard alien={alien} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Featured Series Showcase Section (Netflix / Apple style) */}
      <section className="relative bg-surface/50 py-16 border-y border-white/5">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              badge="Multiverse Archives"
              title="Featured Animated Series"
              description="Six legendary eras spanning two decades of continuous alien canon and high-stakes galactical sagas."
              action={{ label: 'Explore Series Catalog', href: '/series' }}
            />
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featuredSeries.map((s, i) => (
              <Reveal key={s.id} delay={i * 0.1}>
                <SeriesCard series={s} />
              </Reveal>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-primary/20 bg-primary/5 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                <Tv className="size-5" />
              </div>
              <div>
                <h4 className="font-display font-semibold text-white">Stream 24/7 Alien TV Channel</h4>
                <p className="text-xs text-muted-foreground">Continuous fan streaming queue featuring full episodes and animated anthologies.</p>
              </div>
            </div>
            <Button render={<Link href="/watch-tv" />} size="lg" className="rounded-full font-semibold shrink-0">
              <span>Open Player</span>
              <ArrowRight className="size-4 ml-1" />
            </Button>
          </div>
        </div>
      </section>

      {/* Omnitrix Models Hardware Spotlight */}
      <section className="container-page">
        <Reveal>
          <SectionHeading
            badge="Galvan Prime Engineering"
            title="Omnitrix Hardware Generations"
            description="Created by First Thinker Azmuth. Examine every iteration of the Level 20 tech device."
            action={{ label: 'Compare All Models', href: '/watches' }}
          />
        </Reveal>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {featuredWatches.map((w, i) => (
            <Reveal key={w.id} delay={i * 0.1}>
              <WatchCard watch={w} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Interactive Random Alien Generator Widget */}
      <RandomAlienGenerator />

      {/* Timeline Highlights Teaser */}
      <section className="container-page">
        <Reveal>
          <SectionHeading
            badge="Multiverse Chronology"
            title="Two Decades of Canon Timeline"
            description="From the landing of the original prototype pod in Bellwood to the creation of the Biomnitrix."
            action={{ label: 'Explore Full Timeline', href: '/timeline' }}
          />
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {highlightTimeline.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-white/10 bg-surface/60 p-5 flex flex-col justify-between hover:border-primary/40 transition-colors">
                <div>
                  <span className="font-mono text-xs font-semibold text-primary tracking-widest block mb-1">
                    {item.year}
                  </span>
                  <h4 className="font-display text-base font-bold text-white mb-2">{item.title}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5 text-[10px] font-mono text-muted-foreground uppercase">
                  Era: {item.era}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Featured Characters Directory */}
      <section className="container-page">
        <Reveal>
          <SectionHeading
            badge="Heroes & Villains"
            title="Key Universe Characters"
            description="Meet the Plumbers, galactic allies, and deadly conquerors that shape the universe."
            action={{ label: 'View All Characters', href: '/characters' }}
          />
        </Reveal>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredCharacters.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.08}>
              <CharacterCard character={c} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Community Feed & Leaderboard Teaser */}
      <section className="container-page">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-mono text-primary w-fit">
                <Users className="size-3.5" />
                <span>COMMUNITY TRANSMISSIONS</span>
              </div>
              <h2 className="font-display text-3xl font-bold text-white">Latest Fan Discussions</h2>
              <p className="text-sm text-muted-foreground">Join thousands of fans debating alien power levels, custom Omnitrix builds, and lore theories.</p>
            </Reveal>

            <div className="flex flex-col gap-4">
              {communityPosts.slice(0, 3).map((post, i) => (
                <Reveal key={post.id} delay={i * 0.1}>
                  <div className="rounded-2xl border border-white/10 bg-surface/60 p-5 hover:border-primary/30 transition-all">
                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
                      <span className="font-semibold text-white">@{post.handle}</span>
                      <span>{post.timeAgo}</span>
                    </div>
                    <h4 className="font-display text-base font-semibold text-white mb-1">{post.title}</h4>
                    <p className="text-xs text-muted-foreground line-clamp-2">{post.body}</p>
                    <div className="flex items-center gap-4 mt-4 pt-3 border-t border-white/5 text-xs text-muted-foreground">
                      <span>❤️ {post.likes} Upvotes</span>
                      <span>💬 {post.comments} Comments</span>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Button render={<Link href="/community" />} size="lg" className="w-fit rounded-full font-semibold mt-2">
              <span>Join Community Forum</span>
              <ArrowRight className="size-4 ml-1" />
            </Button>
          </div>

          <div className="lg:col-span-5 rounded-3xl border border-white/10 bg-surface/80 p-6 backdrop-blur-xl">
            <h3 className="font-display text-xl font-bold text-white mb-4">Top Fan Leaderboard</h3>
            <div className="flex flex-col gap-3">
              {[
                { rank: 1, name: 'Galvan_Scholar', badge: 'Plumber Legend', points: '14,820 XP' },
                { rank: 2, name: 'KineceleranSpeed', badge: 'Codon Master', points: '12,450 XP' },
                { rank: 3, name: 'VilgaxConqueror', badge: 'Challenger', points: '10,900 XP' },
                { rank: 4, name: 'AnoditeGwen', badge: 'Mana Specialist', points: '9,810 XP' },
              ].map((user) => (
                <div key={user.rank} className="flex items-center justify-between rounded-xl bg-background/50 p-3 border border-white/5">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-bold text-primary">#{user.rank}</span>
                    <div>
                      <span className="font-semibold text-sm text-white block">{user.name}</span>
                      <span className="text-[10px] text-muted-foreground font-mono">{user.badge}</span>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-semibold text-primary">{user.points}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
