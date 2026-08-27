/**
 * Shared domain types for Omnitrix Universe.
 * All content is original/placeholder data — no copyrighted assets are bundled.
 */

export type AlienCategory =
  | 'Combat'
  | 'Speed'
  | 'Elemental'
  | 'Cosmic'
  | 'Tech'
  | 'Stealth'
  | 'Aquatic'
  | 'Beast'

export interface AlienStats {
  strength: number
  speed: number
  intelligence: number
  durability: number
  energy: number
}

export interface Alien {
  id: string
  slug: string
  name: string
  species: string
  homeworld: string
  category: AlienCategory
  /** Signature glow color, used for holographic accents. */
  color: string
  tagline: string
  description: string
  abilities: string[]
  weaknesses: string[]
  debut: string
  stats: AlienStats
  featured?: boolean
  image?: string
}

export interface Series {
  id: string
  slug: string
  title: string
  years: string
  episodes: number
  seasons: number
  rating: number
  synopsis: string
  tone: string
  color: string
  tags: string[]
  featured?: boolean
  image?: string
}

export interface Episode {
  id: string
  title: string
  seriesSlug: string
  season: number
  episode: number
  duration: string
  synopsis: string
}

export interface OmnitrixWatch {
  id: string
  slug: string
  name: string
  generation: string
  era: string
  color: string
  summary: string
  capabilities: string[]
  unlockedAliens: number
  reliability: number
  featured?: boolean
  image?: string
}

export interface Character {
  id: string
  slug: string
  name: string
  role: 'Hero' | 'Ally' | 'Villain' | 'Anti-Hero' | 'Mentor'
  affiliation: string
  species: string
  color: string
  bio: string
  traits: string[]
  firstAppearance: string
  featured?: boolean
  image?: string
}

export interface TimelineEvent {
  id: string
  year: string
  title: string
  era: string
  description: string
  highlight?: boolean
}

export interface CommunityPost {
  id: string
  author: string
  handle: string
  avatarSeed: string
  timeAgo: string
  title: string
  body: string
  tags: string[]
  likes: number
  comments: number
  liked?: boolean
}

export interface LeaderboardEntry {
  id: string
  rank: number
  name: string
  handle: string
  points: number
  badge: string
  streak: number
}

export interface NewsItem {
  id: string
  slug: string
  title: string
  category: string
  date: string
  excerpt: string
  readTime: string
}
