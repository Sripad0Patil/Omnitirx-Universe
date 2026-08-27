import type { OmnitrixWatch } from '@/lib/types'

export const watches: OmnitrixWatch[] = [
  {
    id: 'w-01',
    slug: 'prototype',
    image: '/images/watches/prototype.png',
    name: 'Prototype Omnitrix',
    generation: 'Gen 1',
    era: '2005 — 2008',
    color: '#00ff66',
    summary:
      'The original field unit. Unstable timers, random transformations and a hardwired safety lock that nobody understood yet.',
    capabilities: [
      'Ten stored DNA samples',
      'Automatic timeout',
      'Self-defence lock',
      'Random reselection',
    ],
    unlockedAliens: 10,
    reliability: 62,
    featured: true,
  },
  {
    id: 'w-02',
    slug: 'recalibrated',
    image: '/images/watches/recalibrated.png',
    name: 'Recalibrated Omnitrix',
    generation: 'Gen 2',
    era: '2008 — 2010',
    color: '#2af5ff',
    summary:
      'A full rebuild with a hologram selector, voice command layer and a dramatically expanded sample library.',
    capabilities: [
      'Holographic dial',
      'Voice commands',
      'Master control potential',
      'Universal translator',
    ],
    unlockedAliens: 42,
    reliability: 84,
    featured: true,
  },
  {
    id: 'w-03',
    slug: 'ultimatrix',
    image: '/images/watches/ultimatrix.png',
    name: 'Ultimatrix',
    generation: 'Gen 3',
    era: '2010 — 2012',
    color: '#6e4eff',
    summary:
      'Evolutionary simulation chamber bolted onto the core. Forces a form one million years forward in a single pulse.',
    capabilities: [
      'Evolutionary function',
      'DNA scanning',
      'Combat overclock',
      'Species repository',
    ],
    unlockedAliens: 60,
    reliability: 71,
    featured: true,
  },
  {
    id: 'w-04',
    slug: 'omnitrix-mk10',
    image: '/images/watches/omnitrix-mk10.png',
    name: 'Omnitrix Mk-10',
    generation: 'Gen 4',
    era: '2012 — 2014',
    color: '#ffb347',
    summary:
      'The most stable production model. Adds a live scan array, tactical readouts and a reinforced containment core.',
    capabilities: ['Live DNA scanning', 'Tactical HUD', 'Reinforced core', 'Sample archive'],
    unlockedAliens: 78,
    reliability: 93,
  },
  {
    id: 'w-05',
    slug: 'biomnitrix',
    image: '/images/watches/biomnitrix.png',
    name: 'Biomnitrix',
    generation: 'Experimental',
    era: 'Prototype',
    color: '#fb7185',
    summary:
      'A twin-core rig worn on both wrists, capable of fusing two active forms into a single hybrid body.',
    capabilities: ['Dual-core fusion', 'Hybrid forms', 'Split activation', 'Extreme power draw'],
    unlockedAliens: 24,
    reliability: 48,
  },
  {
    id: 'w-06',
    slug: 'nemetrix',
    image: '/images/watches/nemetrix.png',
    name: 'Nemetrix',
    generation: 'Antagonist',
    era: 'Field-captured',
    color: '#ff3b47',
    summary:
      'A predator-focused counterpart. Every stored form is the natural apex predator of an Omnitrix species.',
    capabilities: ['Predator DNA only', 'Instinct override', 'Counter-transformation', 'No timeout'],
    unlockedAliens: 12,
    reliability: 35,
  },
]

export const featuredWatches = watches.filter((w) => w.featured)

export function getWatchBySlug(slug: string) {
  return watches.find((w) => w.slug === slug)
}
