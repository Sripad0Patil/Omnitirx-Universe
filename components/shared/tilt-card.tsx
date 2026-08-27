'use client'

import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useCallback, type ReactNode } from 'react'

import { cn } from '@/lib/utils'

interface TiltCardProps {
  children: ReactNode
  className?: string
  /** Signature glow colour for the pointer spotlight. */
  glow?: string
  intensity?: number
}

/**
 * 3D pointer-tracking tilt with a colour-matched spotlight.
 * Falls back to a static container when reduced motion is requested.
 */
export function TiltCard({ children, className, glow = 'var(--primary)', intensity = 8 }: TiltCardProps) {
  const reduce = useReducedMotion()

  const rotateX = useSpring(0, { stiffness: 220, damping: 22 })
  const rotateY = useSpring(0, { stiffness: 220, damping: 22 })
  const pointerX = useMotionValue(50)
  const pointerY = useMotionValue(50)

  const spotlight = useMotionTemplate`radial-gradient(320px circle at ${pointerX}% ${pointerY}%, color-mix(in oklab, ${glow} 22%, transparent), transparent 70%)`

  const handleMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (reduce) return
      const rect = event.currentTarget.getBoundingClientRect()
      const px = (event.clientX - rect.left) / rect.width
      const py = (event.clientY - rect.top) / rect.height
      pointerX.set(px * 100)
      pointerY.set(py * 100)
      rotateY.set((px - 0.5) * intensity * 2)
      rotateX.set(-(py - 0.5) * intensity * 2)
    },
    [intensity, pointerX, pointerY, reduce, rotateX, rotateY],
  )

  const handleLeave = useCallback(() => {
    rotateX.set(0)
    rotateY.set(0)
    pointerX.set(50)
    pointerY.set(50)
  }, [pointerX, pointerY, rotateX, rotateY])

  if (reduce) {
    return <div className={cn('relative overflow-hidden', className)}>{children}</div>
  }

  return (
    <motion.div
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className={cn('relative overflow-hidden [transform-style:preserve-3d]', className)}
    >
      <motion.span
        aria-hidden
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
      {children}
    </motion.div>
  )
}
