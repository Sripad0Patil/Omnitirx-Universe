import { PageShell } from '@/components/shared/page-shell'
import { Cpu, ShieldCheck, Sparkles, Layers, Globe, Code } from 'lucide-react'
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion'

export default function AboutPage() {
  return (
    <PageShell
      title="About Omnitrix Universe"
      description="A next-generation, high-performance web experience for the Ben 10 multiverse built with modern web technologies."
    >
      <div className="flex flex-col gap-12 max-w-4xl mx-auto">
        {/* Mission Statement */}
        <div className="rounded-3xl border border-primary/30 bg-surface/80 p-8 sm:p-12 backdrop-blur-xl shadow-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-mono text-primary w-fit mb-4">
            <Sparkles className="size-3.5" />
            <span>PROJECT VISION</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
            Apple Meets Netflix for Ben 10
          </h2>

          <p className="text-base text-muted-foreground leading-relaxed space-y-4">
            Omnitrix Universe was built from the ground up to redefine how fan databases feel. Combining the sleek minimalism of Apple, the bold cybernetics of Valorant and Arcane, and the cinematic depth of Netflix, this archive offers fluid 60fps animations, 3D tilt interaction, and interactive codex search.
          </p>
        </div>

        {/* Tech Stack Grid */}
        <div id="stack" className="rounded-3xl border border-white/10 bg-surface/60 p-8 backdrop-blur-xl">
          <h3 className="font-display text-2xl font-bold text-white mb-6">Built With Modern Architecture</h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 text-xs">
            <div className="rounded-xl border border-white/10 bg-background/50 p-4">
              <span className="font-mono text-primary font-bold block mb-1">Frontend Framework</span>
              <p className="text-white font-semibold">Next.js 15 & React 19</p>
              <p className="text-muted-foreground mt-1">App Router, Server Components, and optimized rendering.</p>
            </div>

            <div className="rounded-xl border border-white/10 bg-background/50 p-4">
              <span className="font-mono text-primary font-bold block mb-1">Styling System</span>
              <p className="text-white font-semibold">Tailwind CSS & CSS Variables</p>
              <p className="text-muted-foreground mt-1">Custom dark laboratory theme tokens and glowing glassmorphism.</p>
            </div>

            <div className="rounded-xl border border-white/10 bg-background/50 p-4">
              <span className="font-mono text-primary font-bold block mb-1">Animations</span>
              <p className="text-white font-semibold">Framer Motion & GSAP</p>
              <p className="text-muted-foreground mt-1">Fluid micro-interactions, 3D mouse tilt parallax, and smooth scrolling.</p>
            </div>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div id="faq" className="rounded-3xl border border-white/10 bg-surface/60 p-8 backdrop-blur-xl">
          <h3 className="font-display text-2xl font-bold text-white mb-6">Frequently Asked Questions</h3>

          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-white font-semibold text-base">
                Is this website affiliated with Cartoon Network or Warner Bros?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-sm leading-relaxed">
                No. Omnitrix Universe is an independent, non-commercial community fan project. All character names, concepts, and trademarks belong to their respective rights holders.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
              <AccordionTrigger className="text-white font-semibold text-base">
                How many alien forms are in the Codon Stream database?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-sm leading-relaxed">
                The canon Omnitrix holds 1,000,912 alien DNA samples. In this archive, we have fully documented 24 flagship transformations with complete stats and weaknesses.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3">
              <AccordionTrigger className="text-white font-semibold text-base">
                Can I contribute new fan art or lore entries?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-sm leading-relaxed">
                Yes! Head over to the Community section to share posts, vote on theories, and climb the leaderboard ranking.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </PageShell>
  )
}
