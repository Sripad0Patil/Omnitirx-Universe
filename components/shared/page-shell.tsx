import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'
import { AmbientBackground } from '@/components/shared/ambient-background'
import { Eyebrow } from '@/components/shared/section-heading'
import { Reveal } from '@/components/shared/reveal'

interface PageShellProps {
  eyebrow?: string
  title: string
  description?: string
  children: ReactNode
  /** Optional slot rendered beneath the description (stats, filters, CTAs). */
  aside?: ReactNode
  className?: string
}

/**
 * Standard page header + content wrapper.
 * Keeps spacing, max-width and heading hierarchy identical across every route.
 */
export function PageShell({ eyebrow, title, description, children, aside, className }: PageShellProps) {
  return (
    <div className={cn('relative', className)}>
      <section className="relative overflow-hidden border-b border-border/60 px-4 pt-32 pb-16 sm:px-6 lg:px-8 lg:pt-40 lg:pb-20">
        <AmbientBackground variant="subtle" />

        <div className="relative mx-auto flex max-w-7xl flex-col gap-5">
          <Reveal className="flex flex-col gap-4">
            {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
            <h1 className="max-w-3xl text-4xl leading-[1.05] text-balance sm:text-5xl lg:text-6xl">{title}</h1>
            {description ? (
              <p className="max-w-2xl text-base leading-relaxed text-muted-foreground text-pretty lg:text-lg">
                {description}
              </p>
            ) : null}
          </Reveal>

          {aside ? (
            <Reveal delay={0.1} className="mt-2">
              {aside}
            </Reveal>
          ) : null}
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">{children}</div>
    </div>
  )
}
