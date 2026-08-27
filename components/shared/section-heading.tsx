import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

import { cn } from '@/lib/utils'
import { Reveal } from '@/components/shared/reveal'

interface SectionHeadingProps {
  eyebrow?: string
  badge?: string
  title: string
  description?: string
  action?: { href: string; label: string }
  align?: 'left' | 'center'
  className?: string
  as?: 'h1' | 'h2' | 'h3'
}

export function SectionHeading({
  eyebrow,
  badge,
  title,
  description,
  action,
  align = 'left',
  className,
  as: Tag = 'h2',
}: SectionHeadingProps) {
  const displayEyebrow = eyebrow ?? badge
  return (
    <Reveal
      className={cn(
        'flex flex-col gap-5 md:flex-row md:items-end md:justify-between',
        align === 'center' && 'md:flex-col md:items-center md:text-center',
        className,
      )}
    >
      <div className={cn('flex max-w-2xl flex-col gap-3', align === 'center' && 'items-center')}>
        {displayEyebrow ? <Eyebrow>{displayEyebrow}</Eyebrow> : null}
        <Tag className="text-3xl leading-tight text-balance sm:text-4xl lg:text-5xl">{title}</Tag>
        {description ? (
          <p className="text-base leading-relaxed text-muted-foreground text-pretty">
            {description}
          </p>
        ) : null}
      </div>

      {action ? (
        <Link
          href={action.href}
          className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium transition-colors hover:border-primary/60 hover:text-primary"
        >
          {action.label}
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      ) : null}
    </Reveal>
  )
}

export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex w-fit items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 font-mono text-[0.7rem] tracking-[0.18em] text-primary uppercase',
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-primary shadow-[0_0_8px_var(--primary)]" />
      {children}
    </span>
  )
}
