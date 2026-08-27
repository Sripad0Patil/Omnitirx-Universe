import Link from 'next/link'
import { Rss, Send } from 'lucide-react'
import { Github, Twitch, Youtube } from '@/components/ui/icons'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { OmnitrixMark } from '@/components/shared/omnitrix-mark'
import { footerNav } from '@/lib/nav'

const socials = [
  { href: '#', label: 'YouTube', icon: Youtube },
  { href: '#', label: 'Twitch', icon: Twitch },
  { href: '#', label: 'GitHub', icon: Github },
  { href: '#', label: 'RSS', icon: Rss },
]

export function SiteFooter() {
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-border bg-surface">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 left-1/2 size-[40rem] -translate-x-1/2 rounded-full opacity-20 blur-[120px]"
        style={{ background: 'radial-gradient(circle, var(--primary), transparent 65%)' }}
      />

      <div className="relative container-page py-16">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_2fr]">
          <div className="flex flex-col gap-6">
            <Link href="/" className="inline-flex items-center gap-3" aria-label="Omnitrix Universe home">
              <OmnitrixMark className="size-9 text-primary" animated />
              <span className="flex flex-col leading-none">
                <span className="font-display text-lg font-semibold">Omnitrix Universe</span>
                <span className="font-mono text-[0.62rem] tracking-[0.24em] text-muted-foreground uppercase">
                  Fan archive · Est. 2026
                </span>
              </span>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground text-pretty">
              A community-built archive of every alien form, watch generation and era of the
              franchise. Independent, non-commercial, and packed with people who argue about
              power scaling.
            </p>

            <form className="flex w-full max-w-sm items-center gap-2">
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <Input
                id="footer-email"
                type="email"
                required
                placeholder="you@example.com"
                className="h-10 rounded-full bg-background/60"
              />
              <Button type="submit" size="lg" className="h-10 shrink-0 rounded-full font-semibold">
                <Send className="size-4" aria-hidden />
                <span className="sr-only sm:not-sr-only">Subscribe</span>
              </Button>
            </form>

            <ul className="flex items-center gap-2">
              {socials.map(({ href, label, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    className="inline-flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                  >
                    <Icon className="size-4" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {footerNav.map((column) => (
              <div key={column.heading} className="flex flex-col gap-4">
                <p className="font-mono text-[0.65rem] tracking-[0.2em] text-muted-foreground uppercase">
                  {column.heading}
                </p>
                <ul className="flex flex-col gap-2.5">
                  {column.links.map((link) => (
                    <li key={link.href + link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-primary"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Omnitrix Universe. An unofficial fan project.</p>
          <p className="text-pretty">
            All character names and concepts belong to their respective rights holders. No
            copyrighted artwork is bundled in this repository.
          </p>
        </div>
      </div>
    </footer>
  )
}
