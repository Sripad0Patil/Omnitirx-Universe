'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronDown, Menu, Search, X } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { BrandLock } from '@/components/shared/omnitrix-mark'
import { SearchDialog } from '@/components/layout/search-dialog'
import { ThemeToggle } from '@/components/layout/theme-toggle'
import { ProfileMenu } from '@/components/layout/profile-menu'
import { primaryNav, flatNav } from '@/lib/nav'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const pathname = usePathname()
  const reduce = useReducedMotion()
  const [scrolled, setScrolled] = useState(false)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpenMenu(null)
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen(true)
      }
      if (event.key === 'Escape') setOpenMenu(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const isActive = (href?: string) =>
    !!href && (href === '/' ? pathname === '/' : pathname.startsWith(href))

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        Skip to content
      </a>

      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          scrolled ? 'py-2' : 'py-4',
        )}
        onMouseLeave={() => setOpenMenu(null)}
      >
        <div className="container-page">
          <div
            className={cn(
              'flex items-center justify-between gap-4 rounded-2xl px-3 py-2 transition-all duration-500 sm:px-4',
              scrolled ? 'glass-strong shadow-[0_10px_40px_-24px_rgba(0,0,0,0.9)]' : 'border-transparent',
            )}
          >
            <Link
              href="/"
              className="rounded-lg focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none"
              aria-label="Omnitrix Universe home"
            >
              <BrandLock />
            </Link>

            {/* Desktop navigation */}
            <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
              {primaryNav.map((group) => {
                const hasMenu = !!group.columns
                const active = openMenu === group.label

                if (!hasMenu) {
                  return (
                    <Link
                      key={group.label}
                      href={group.href ?? '#'}
                      onMouseEnter={() => setOpenMenu(null)}
                      className={cn(
                        'relative rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground',
                        isActive(group.href) && 'text-primary',
                      )}
                    >
                      {group.label}
                      {isActive(group.href) ? (
                        <span className="absolute inset-x-3 -bottom-0.5 h-px bg-primary shadow-[0_0_10px_var(--primary)]" />
                      ) : null}
                    </Link>
                  )
                }

                return (
                  <div key={group.label} className="relative">
                    <button
                      type="button"
                      onMouseEnter={() => setOpenMenu(group.label)}
                      onClick={() => setOpenMenu(active ? null : group.label)}
                      aria-expanded={active}
                      className={cn(
                        'inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground',
                        active && 'text-foreground',
                      )}
                    >
                      {group.label}
                      <ChevronDown
                        className={cn('size-3.5 transition-transform', active && 'rotate-180')}
                        aria-hidden
                      />
                    </button>
                  </div>
                )
              })}
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="hidden items-center gap-2 rounded-full border border-border px-3 py-2 text-xs text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground md:inline-flex"
              >
                <Search className="size-3.5" aria-hidden />
                <span>Search</span>
                <kbd className="rounded border border-border px-1 font-mono text-[0.6rem]">⌘K</kbd>
              </button>

              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search"
                className="inline-flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary md:hidden"
              >
                <Search className="size-4" aria-hidden />
              </button>

              <ThemeToggle />
              <ProfileMenu />

              <Button
                render={<Link href="/signup" />}
                size="lg"
                className="hidden rounded-full font-semibold glow-soft sm:inline-flex"
              >
                Join free
              </Button>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                className="inline-flex size-9 items-center justify-center rounded-full border border-border text-foreground lg:hidden"
              >
                <Menu className="size-4" aria-hidden />
              </button>
            </div>
          </div>

          {/* Mega menu */}
          <AnimatePresence>
            {openMenu ? (
              <motion.div
                key={openMenu}
                initial={reduce ? undefined : { opacity: 0, y: -8 }}
                animate={reduce ? undefined : { opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => setOpenMenu(openMenu)}
                className="absolute inset-x-0 top-full hidden px-5 pt-2 lg:block md:px-8"
              >
                <MegaPanel label={openMenu} onNavigate={() => setOpenMenu(null)} />
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </header>

      <MobileDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} pathname={pathname} />
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  )
}

function MegaPanel({ label, onNavigate }: { label: string; onNavigate: () => void }) {
  const group = primaryNav.find((g) => g.label === label)
  if (!group?.columns) return null

  return (
    <div className="mx-auto grid max-w-5xl gap-6 rounded-2xl p-6 glass-strong shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)] md:grid-cols-[1fr_1fr_0.9fr]">
      {group.columns.map((column) => (
        <div key={column.heading} className="flex flex-col gap-3">
          <p className="font-mono text-[0.65rem] tracking-[0.2em] text-muted-foreground uppercase">
            {column.heading}
          </p>
          <ul className="flex flex-col gap-1">
            {column.links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={onNavigate}
                  className="group block rounded-xl px-3 py-2 transition-colors hover:bg-primary/10"
                >
                  <span className="block text-sm font-medium transition-colors group-hover:text-primary">
                    {link.label}
                  </span>
                  {link.description ? (
                    <span className="block text-xs text-muted-foreground">{link.description}</span>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}

      {group.feature ? (
        <Link
          href={group.feature.href}
          onClick={onNavigate}
          className="group relative flex flex-col justify-between gap-4 overflow-hidden rounded-xl border border-primary/25 bg-primary/8 p-4 transition-colors hover:border-primary/50"
        >
          <span
            aria-hidden
            className="absolute -top-16 -right-16 size-40 rounded-full opacity-40 blur-3xl"
            style={{ background: 'radial-gradient(circle, var(--primary), transparent 65%)' }}
          />
          <span className="relative">
            <span className="block font-display text-base font-semibold">{group.feature.title}</span>
            <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
              {group.feature.body}
            </span>
          </span>
          <span className="relative inline-flex w-fit items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">
            {group.feature.cta}
          </span>
        </Link>
      ) : null}
    </div>
  )
}

function MobileDrawer({
  open,
  onClose,
  pathname,
}: {
  open: boolean
  onClose: () => void
  pathname: string
}) {
  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-60 bg-black/70 backdrop-blur-sm lg:hidden"
          />
          <motion.aside
            role="dialog"
            aria-label="Site navigation"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="fixed inset-y-0 right-0 z-70 flex w-[min(20rem,88vw)] flex-col gap-6 overflow-y-auto border-l border-border bg-surface p-6 lg:hidden"
          >
            <div className="flex items-center justify-between">
              <BrandLock />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="inline-flex size-9 items-center justify-center rounded-full border border-border"
              >
                <X className="size-4" aria-hidden />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {flatNav.map((link) => {
                const active = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href)
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={onClose}
                    className={cn(
                      'rounded-xl px-3 py-3 text-base font-medium transition-colors',
                      active ? 'bg-primary/12 text-primary' : 'text-muted-foreground hover:bg-muted/60',
                    )}
                  >
                    {link.label}
                  </Link>
                )
              })}
            </nav>

            <div className="mt-auto flex flex-col gap-3">
              <Button render={<Link href="/signup" onClick={onClose} />} size="lg" className="w-full rounded-full font-semibold">
                Create free account
              </Button>
              <Button
                render={<Link href="/login" onClick={onClose} />}
                variant="outline"
                size="lg"
                className="w-full rounded-full"
              >
                Sign in
              </Button>
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  )
}
