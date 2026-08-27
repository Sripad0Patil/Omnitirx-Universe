'use client'

import { motion, useReducedMotion } from 'framer-motion'

import { cn } from '@/lib/utils'

interface StatBarProps {
  label: string
  value: number
  max?: number
  color?: string
  className?: string
}

/** Animated horizontal meter used for alien stats and watch reliability. */
export function StatBar({ label, value, max = 100, color = 'var(--primary)', className }: StatBarProps) {
  const reduce = useReducedMotion()
  const pct = Math.min(100, Math.round((value / max) * 100))

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{label}</span>
        <span className="font-mono text-xs tabular-nums text-foreground/80">{pct}</span>
      </div>
      <div
        role="meter"
        aria-label={label}
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-1.5 overflow-hidden rounded-full bg-foreground/10"
      >
        <motion.div
          className="h-full rounded-full"
          style={{ background: color, boxShadow: `0 0 12px ${color}` }}
          initial={reduce ? { width: `${pct}%` } : { width: 0 }}
          whileInView={{ width: `${pct}%` }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  )
}
