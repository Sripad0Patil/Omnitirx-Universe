import type { NewsItem, TimelineEvent } from '@/lib/types'

export const timeline: TimelineEvent[] = [
  {
    id: 't-01',
    year: '2005',
    title: 'First Contact',
    era: 'Gen 1',
    description:
      'A damaged pod lands in a forest clearing. The device inside bonds permanently to the first wrist it finds and the franchise begins.',
    highlight: true,
  },
  {
    id: 't-02',
    year: '2006',
    title: 'The Codex Expands',
    era: 'Gen 1',
    description:
      'Ten forms become a working roster. The device starts unlocking samples that were never on the original manifest.',
  },
  {
    id: 't-03',
    year: '2007',
    title: 'Master Control',
    era: 'Gen 1',
    description:
      'Timers, lockouts and random reselection are bypassed for the first time. Consequences follow immediately.',
  },
  {
    id: 't-04',
    year: '2008',
    title: 'Recalibration',
    era: 'Gen 2',
    description:
      'The unit rebuilds itself from the inside out, introducing the holographic selector and a serialised galactic conflict.',
    highlight: true,
  },
  {
    id: 't-05',
    year: '2010',
    title: 'Evolutionary Function',
    era: 'Gen 3',
    description:
      'The Ultimatrix simulates a million years of evolution per transformation. Power ceilings collapse upward.',
    highlight: true,
  },
  {
    id: 't-06',
    year: '2012',
    title: 'Dual Timelines',
    era: 'Gen 4',
    description:
      'Omniverse splits its narrative between past and present, documenting the widest version of the universe so far.',
  },
  {
    id: 't-07',
    year: '2016',
    title: 'The Reboot',
    era: 'Modern',
    description:
      'A fresh animation language returns the story to the summer road trip that started everything.',
  },
  {
    id: 't-08',
    year: '2021',
    title: 'Anniversary Arc',
    era: 'Modern',
    description:
      'Cross-generation crossovers bring every era of the wielder into the same frame.',
  },
  {
    id: 't-09',
    year: 'Next',
    title: 'Universe Chronicles',
    era: 'Upcoming',
    description:
      'An anthology format focused on individual homeworlds, cultures and the species behind each stored sample.',
    highlight: true,
  },
]

export const timelineEvents = timeline

export const news: NewsItem[] = [
  {
    id: 'n-01',
    slug: 'codex-hits-24-forms',
    title: 'Alien codex crosses 24 fully documented forms',
    category: 'Codex',
    date: 'Jul 24, 2026',
    excerpt:
      'Every entry now ships with a full stat breakdown, homeworld profile and weakness matrix contributed by the community.',
    readTime: '4 min read',
  },
  {
    id: 'n-02',
    slug: 'holographic-watch-viewer',
    title: 'Holographic watch viewer enters open beta',
      category: 'Product',
    date: 'Jul 18, 2026',
    excerpt:
      'Rotate, disassemble and inspect every Omnitrix generation in a real-time 3D viewer built for the browser.',
    readTime: '6 min read',
  },
  {
    id: 'n-03',
    slug: 'community-leaderboard',
    title: 'Season 3 of the community leaderboard is live',
    category: 'Community',
    date: 'Jul 11, 2026',
    excerpt:
      'New badge tiers, weekly streak multipliers and a redesigned top-fans wall for the most active contributors.',
    readTime: '3 min read',
  },
  {
    id: 'n-04',
    slug: 'chronicles-announcement',
    title: 'Universe Chronicles anthology announced',
    category: 'Series',
    date: 'Jul 02, 2026',
    excerpt:
      'Twelve episodes, twelve homeworlds. A worldbuilding-first format for the deepest corners of the codex.',
    readTime: '5 min read',
  },
]
