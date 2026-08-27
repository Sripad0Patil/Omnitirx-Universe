export interface NavLink {
  href: string
  label: string
  description?: string
}

export interface NavGroup {
  label: string
  href?: string
  /** When present the item renders as a mega-menu trigger. */
  columns?: { heading: string; links: NavLink[] }[]
  feature?: { title: string; body: string; href: string; cta: string }
}

export const primaryNav: NavGroup[] = [
  {
    label: 'Explore',
    columns: [
      {
        heading: 'Codex',
        links: [
          { href: '/aliens', label: 'Aliens', description: '24 documented forms' },
          { href: '/characters', label: 'Characters', description: 'Heroes, allies, villains' },
          { href: '/timeline', label: 'Timeline', description: 'Two decades of canon' },
        ],
      },
      {
        heading: 'Hardware',
        links: [
          { href: '/watches', label: 'Omnitrix Watches', description: 'Every generation' },
          { href: '/watches#comparison', label: 'Compare Models', description: 'Side-by-side specs' },
        ],
      },
    ],
    feature: {
      title: 'Random Alien Generator',
      body: 'Spin the dial and let the Omnitrix decide your next form.',
      href: '/aliens#generator',
      cta: 'Activate',
    },
  },
  {
    label: 'Watch',
    columns: [
      {
        heading: 'Streaming',
        links: [
          { href: '/watch-tv', label: 'Watch TV', description: 'Continuous alien channel' },
          { href: '/series', label: 'TV Series', description: 'Six eras, 300+ episodes' },
        ],
      },
      {
        heading: 'Collections',
        links: [
          { href: '/series/the-original', label: 'The Original Run' },
          { href: '/series/alien-force', label: 'Alien Force' },
          { href: '/series/ultimate-evolution', label: 'Ultimate Evolution' },
        ],
      },
    ],
    feature: {
      title: 'Now streaming',
      body: 'Universe Chronicles anthology — twelve homeworlds, twelve stories.',
      href: '/watch-tv',
      cta: 'Open player',
    },
  },
  { label: 'Community', href: '/community' },
  { label: 'About', href: '/about' },
]

export const flatNav: NavLink[] = [
  { href: '/', label: 'Home' },
  { href: '/watch-tv', label: 'Watch TV' },
  { href: '/aliens', label: 'Aliens' },
  { href: '/watches', label: 'Omnitrix Watches' },
  { href: '/series', label: 'TV Series' },
  { href: '/characters', label: 'Characters' },
  { href: '/timeline', label: 'Timeline' },
  { href: '/community', label: 'Community' },
  { href: '/about', label: 'About' },
]

export const footerNav = [
  {
    heading: 'Codex',
    links: [
      { href: '/aliens', label: 'Aliens' },
      { href: '/characters', label: 'Characters' },
      { href: '/watches', label: 'Omnitrix Watches' },
      { href: '/timeline', label: 'Timeline' },
    ],
  },
  {
    heading: 'Watch',
    links: [
      { href: '/watch-tv', label: 'Live channel' },
      { href: '/series', label: 'All series' },
      { href: '/series/the-original', label: 'The Original Run' },
      { href: '/series/omniverse', label: 'Omniverse' },
    ],
  },
  {
    heading: 'Community',
    links: [
      { href: '/community', label: 'Feed' },
      { href: '/community#leaderboard', label: 'Leaderboard' },
      { href: '/profile', label: 'Your profile' },
      { href: '/signup', label: 'Create account' },
    ],
  },
  {
    heading: 'Project',
    links: [
      { href: '/about', label: 'About' },
      { href: '/about#faq', label: 'FAQ' },
      { href: '/about#stack', label: 'Tech stack' },
      { href: '/login', label: 'Sign in' },
    ],
  },
]
