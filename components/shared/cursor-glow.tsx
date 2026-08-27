'use client'

import { useEffect, useRef } from 'react'

/**
 * Soft Omnitrix-green cursor light. Pointer-fine devices only, and written
 * directly to a CSS transform so it never triggers React re-renders.
 */
export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce) return

    const el = ref.current
    if (!el) return

    let raf = 0
    let targetX = window.innerWidth / 2
    let targetY = window.innerHeight / 2
    let currentX = targetX
    let currentY = targetY

    const onMove = (event: PointerEvent) => {
      targetX = event.clientX
      targetY = event.clientY
      el.style.opacity = '1'
    }

    const loop = () => {
      currentX += (targetX - currentX) * 0.12
      currentY += (targetY - currentY) * 0.12
      el.style.transform = `translate3d(${currentX - 200}px, ${currentY - 200}px, 0)`
      raf = requestAnimationFrame(loop)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    raf = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-30 size-100 rounded-full opacity-0 mix-blend-screen transition-opacity duration-700 max-md:hidden"
      style={{
        background:
          'radial-gradient(circle, color-mix(in oklab, var(--primary) 12%, transparent), transparent 62%)',
      }}
    />
  )
}
