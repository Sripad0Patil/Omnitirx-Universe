'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Sparkles, Zap, Shield, Flame, Activity } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { OmnitrixMark } from '@/components/shared/omnitrix-mark'
import { aliens } from '@/lib/data/aliens'

interface HoverState {
  id: string
  name: string
  color: string
  theme: string
  glowClass: string
  bgGlow: string
  particleColor: string
  tagline: string
  category: string
}

const FEATURED_HERO_ALIENS: HoverState[] = [
  {
    id: 'heatblast',
    name: 'Heatblast',
    color: '#FF6B00',
    theme: 'orange',
    glowClass: 'shadow-[0_0_80px_rgba(255,107,0,0.6)]',
    bgGlow: 'radial-gradient(circle at 50% 50%, rgba(255, 107, 0, 0.25), transparent 70%)',
    particleColor: 'rgba(255, 120, 30, 0.8)',
    tagline: 'Pyronite • Plasma Flame Generation',
    category: 'Elemental',
  },
  {
    id: 'xlr8',
    name: 'XLR8',
    color: '#2AF5FF',
    theme: 'cyan',
    glowClass: 'shadow-[0_0_80px_rgba(42,245,255,0.6)]',
    bgGlow: 'radial-gradient(circle at 50% 50%, rgba(42, 245, 255, 0.25), transparent 70%)',
    particleColor: 'rgba(42, 245, 255, 0.8)',
    tagline: 'Kineceleran • Hypersonic Kinetic Friction',
    category: 'Speed',
  },
  {
    id: 'four-arms',
    name: 'Four Arms',
    color: '#FF2A4B',
    theme: 'red',
    glowClass: 'shadow-[0_0_80px_rgba(255,42,75,0.6)]',
    bgGlow: 'radial-gradient(circle at 50% 50%, rgba(255, 42, 75, 0.25), transparent 70%)',
    particleColor: 'rgba(255, 50, 80, 0.8)',
    tagline: 'Tetramand • Quad-Brute Tremor Force',
    category: 'Combat',
  },
  {
    id: 'diamondhead',
    name: 'Diamondhead',
    color: '#00E5FF',
    theme: 'teal',
    glowClass: 'shadow-[0_0_80px_rgba(0,229,255,0.6)]',
    bgGlow: 'radial-gradient(circle at 50% 50%, rgba(0, 229, 255, 0.25), transparent 70%)',
    particleColor: 'rgba(0, 235, 225, 0.8)',
    tagline: 'Petrosapien • Refractive Tayden Crystal',
    category: 'Elemental',
  },
]

export function Omnitrix3DHero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [rotateX, setRotateX] = useState(0)
  const [rotateY, setRotateY] = useState(0)
  const [activeAlien, setActiveAlien] = useState<HoverState | null>(null)
  const [isDialActive, setIsDialActive] = useState(false)

  // 3D Parallax Tilt effect on mouse move
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      const deltaX = (e.clientX - centerX) / (rect.width / 2)
      const deltaY = (e.clientY - centerY) / (rect.height / 2)

      setRotateY(deltaX * 18)
      setRotateX(-deltaY * 18)
    }

    const container = containerRef.current
    if (container) {
      container.addEventListener('mousemove', handleMouseMove)
    }

    return () => {
      if (container) container.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  // Canvas particle stream effect
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId: number
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth)
    let height = (canvas.height = canvas.parentElement?.clientHeight || 600)

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return
      width = canvas.width = canvas.parentElement.clientWidth
      height = canvas.height = canvas.parentElement.clientHeight
    }
    window.addEventListener('resize', handleResize)

    const particleCount = 45
    const particles = Array.from({ length: particleCount }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2.5 + 0.8,
      speedY: -(Math.random() * 1.2 + 0.3),
      speedX: (Math.random() - 0.5) * 0.8,
      alpha: Math.random() * 0.7 + 0.2,
    }))

    const render = () => {
      ctx.clearRect(0, 0, width, height)

      const activeColor = activeAlien ? activeAlien.particleColor : 'rgba(0, 255, 102, 0.7)'

      particles.forEach((p) => {
        p.y += p.speedY
        p.x += p.speedX

        if (p.y < 0) {
          p.y = height + 10
          p.x = Math.random() * width
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = activeColor
        ctx.shadowBlur = 12
        ctx.shadowColor = activeColor
        ctx.fill()
      })

      animationFrameId = requestAnimationFrame(render)
    }

    render()

    return () => {
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animationFrameId)
    }
  }, [activeAlien])

  const currentColor = activeAlien ? activeAlien.color : '#00FF66'

  return (
    <section
      ref={containerRef}
      className="relative min-h-[92vh] w-full overflow-hidden bg-[#050505] flex items-center justify-center pt-24 pb-16 px-4 select-none"
      style={{ perspective: '1200px' }}
    >
      {/* Background Lab Grid & Ambient Glow */}
      <div
        className="pointer-events-none absolute inset-0 transition-all duration-700 opacity-30"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Dynamic Background Glow based on active hovered alien */}
      <div
        className="pointer-events-none absolute inset-0 transition-all duration-700 ease-out"
        style={{
          background: activeAlien
            ? activeAlien.bgGlow
            : 'radial-gradient(circle at 50% 50%, rgba(0, 255, 102, 0.18), transparent 70%)',
        }}
      />

      {/* Particle Canvas Layer */}
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 z-0" />

      <div className="container-page relative z-10 grid gap-12 lg:grid-cols-12 items-center">
        {/* Left Column: Hero Text */}
        <div className="lg:col-span-5 flex flex-col gap-6 text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-xs font-mono tracking-wider text-primary w-fit shadow-[0_0_15px_rgba(0,255,102,0.2)]"
          >
            <Activity className="size-3.5 animate-pulse" />
            <span>CODON STREAM ONLINE • CANON ARCHIVE</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08]"
          >
            The Ultimate <br />
            <span
              className="transition-colors duration-500 bg-clip-text text-transparent"
              style={{
                backgroundImage: `linear-gradient(135deg, ${currentColor}, #ffffff, ${currentColor})`,
              }}
            >
              Omnitrix Codex
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl text-pretty"
          >
            Enter the central database of Galvan Prime. Explore over 1,000,000 alien species,
            watch generations, multi-era canon, and real-time episode streams in a cinematic experience.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <Button
              render={<Link href="/aliens" />}
              size="xl"
              className="rounded-full px-8 font-semibold text-base shadow-[0_0_25px_rgba(0,255,102,0.4)] transition-all hover:scale-105"
            >
              <span>Explore Aliens</span>
              <ArrowRight className="size-5 ml-1" />
            </Button>

            <Button
              render={<Link href="/watch-tv" />}
              variant="outline"
              size="xl"
              className="rounded-full px-7 font-medium text-base border-white/20 hover:border-primary/60 hover:bg-primary/10"
            >
              <Zap className="size-4 mr-2 text-primary" />
              <span>Watch Live Stream</span>
            </Button>
          </motion.div>

          {/* Quick Stats Pill */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 text-xs text-muted-foreground"
          >
            <div>
              <span className="block font-display text-lg font-bold text-white">24+</span>
              <span>Documented Aliens</span>
            </div>
            <div>
              <span className="block font-display text-lg font-bold text-white">5</span>
              <span>Omnitrix Eras</span>
            </div>
            <div>
              <span className="block font-display text-lg font-bold text-white">300+</span>
              <span>Episodes</span>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Interactive 3D Rotating Omnitrix & Hologram */}
        <div className="lg:col-span-7 relative flex items-center justify-center min-h-[460px] sm:min-h-[540px]">
          {/* Hologram Light Pillar Beam */}
          <div
            className="pointer-events-none absolute bottom-12 left-1/2 -translate-x-1/2 w-64 h-96 transition-all duration-700 blur-2xl opacity-40"
            style={{
              background: `linear-gradient(to top, ${currentColor}, transparent)`,
            }}
          />

          {/* 3D Tilt Container */}
          <motion.div
            className="relative z-10 flex items-center justify-center"
            style={{
              transformStyle: 'preserve-3d',
              transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
              transition: 'transform 0.15s ease-out',
            }}
          >
            {/* Outer Cybernetic Ring */}
            <div
              className="relative flex items-center justify-center size-72 sm:size-96 rounded-full border border-white/10 p-4 transition-all duration-700"
              style={{
                boxShadow: activeAlien
                  ? `0 0 90px ${activeAlien.color}55, inset 0 0 40px ${activeAlien.color}33`
                  : '0 0 80px rgba(0,255,102,0.35), inset 0 0 40px rgba(0,255,102,0.2)',
              }}
            >
              {/* Rotating Ring Lines */}
              <div
                className="absolute inset-0 rounded-full border-2 border-dashed transition-all duration-500 animate-[spin_25s_linear_infinite]"
                style={{ borderColor: `${currentColor}44` }}
              />

              {/* Holographic Beam Vertical Line */}
              <div
                className="absolute bottom-1/2 left-1/2 -translate-x-1/2 w-1 h-64 transition-colors duration-500 opacity-70 blur-sm pointer-events-none"
                style={{
                  background: `linear-gradient(to top, ${currentColor}, transparent)`,
                }}
              />

              {/* Central Omnitrix Core Dial */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                onClick={() => setIsDialActive(!isDialActive)}
                className="relative cursor-pointer size-48 sm:size-64 rounded-full bg-gradient-to-b from-[#181818] via-[#0b0b0b] to-[#040404] border-4 flex items-center justify-center shadow-2xl transition-all duration-500 group"
                style={{
                  borderColor: currentColor,
                  boxShadow: `0 0 50px ${currentColor}66`,
                }}
              >
                {/* Dial Inner Hourglass Symbol */}
                <div className="relative size-32 sm:size-44 flex items-center justify-center">
                  <OmnitrixMark
                    className="size-28 sm:size-40 transition-transform duration-700 group-hover:rotate-45"
                    color={currentColor}
                    animated
                  />

                  {/* Pulsing Energy Core */}
                  <span
                    className="absolute size-16 sm:size-24 rounded-full animate-ping opacity-30 pointer-events-none"
                    style={{ background: currentColor }}
                  />
                </div>

                {/* Dial Center Glow Status */}
                <div className="absolute -bottom-4 bg-background/90 border border-white/10 px-3 py-1 rounded-full text-[11px] font-mono tracking-widest text-muted-foreground shadow-lg backdrop-blur-md">
                  {activeAlien ? activeAlien.name.toUpperCase() : 'DIAL: READY'}
                </div>
              </motion.div>

              {/* Floating Hologram Cards around the Watch */}
              <AnimatePresence>
                {FEATURED_HERO_ALIENS.map((alien, idx) => {
                  // Angle placement for 4 cards around the watch
                  const angles = [
                    'top-0 -left-12 sm:-left-20',
                    'top-0 -right-12 sm:-right-20',
                    'bottom-0 -left-12 sm:-left-20',
                    'bottom-0 -right-12 sm:-right-20',
                  ]

                  const isHovered = activeAlien?.id === alien.id

                  return (
                    <motion.div
                      key={alien.id}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: isHovered ? 1.1 : 1 }}
                      whileHover={{ scale: 1.12, zIndex: 30 }}
                      onMouseEnter={() => setActiveAlien(alien)}
                      onMouseLeave={() => setActiveAlien(null)}
                      className={`absolute ${angles[idx]} cursor-pointer z-20 transition-transform`}
                    >
                      <div
                        className={`group relative flex items-center gap-3 rounded-2xl border p-3 sm:p-4 backdrop-blur-md transition-all duration-500 ${
                          isHovered
                            ? 'border-white/40 bg-surface/90 shadow-2xl'
                            : 'border-white/10 bg-surface/40 hover:border-white/30 hover:bg-surface/80'
                        }`}
                        style={{
                          borderColor: isHovered ? alien.color : undefined,
                          boxShadow: isHovered ? `0 0 30px ${alien.color}66` : undefined,
                        }}
                      >
                        {/* Glow Circle */}
                        <div
                          className="size-3 sm:size-4 rounded-full transition-transform group-hover:scale-125"
                          style={{
                            background: alien.color,
                            boxShadow: `0 0 12px ${alien.color}`,
                          }}
                        />

                        <div className="flex flex-col text-left">
                          <span className="font-display text-sm font-semibold text-white tracking-wide">
                            {alien.name}
                          </span>
                          <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
                            {alien.category}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Active Holographic Alien Spec Floating Banner */}
          <AnimatePresence>
            {activeAlien && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="absolute -bottom-6 z-30 max-w-md w-full mx-auto p-4 rounded-2xl glass-strong border border-white/20 text-center shadow-2xl backdrop-blur-xl"
                style={{
                  borderColor: activeAlien.color,
                  boxShadow: `0 10px 40px ${activeAlien.color}33`,
                }}
              >
                <div className="flex items-center justify-between text-xs font-mono text-muted-foreground mb-1">
                  <span>DNA SAMPLE OVERRIDE</span>
                  <span style={{ color: activeAlien.color }}>SYSTEM LOCKED</span>
                </div>
                <h4
                  className="font-display text-xl font-bold tracking-wide"
                  style={{ color: activeAlien.color }}
                >
                  {activeAlien.name}
                </h4>
                <p className="text-xs text-foreground/80 mt-1">{activeAlien.tagline}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
