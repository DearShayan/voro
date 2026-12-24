import { useEffect, useState, type MouseEvent } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { sectionLinks } from '../../data/nav'
import { site } from '../../data/site'
import type { Theme } from '../../types'
import { ThemeToggle } from '../ui/ThemeToggle'
import { cn } from '../../lib/cn'

interface NavbarProps {
  theme: Theme
  onToggleTheme: (event?: MouseEvent<HTMLButtonElement>) => void
}

const pillSurface = cn(
  'flex h-11 items-center rounded-full border p-1 backdrop-blur-2xl transition-all duration-300',
  'border-line/90 bg-surface/85 shadow-[0_10px_30px_-12px_rgba(6,16,21,0.18),inset_0_1px_0_rgba(255,255,255,0.65)]',
  'dark:border-white/[0.1] dark:bg-[#141418]/85 dark:shadow-[0_14px_36px_-10px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.06)]',
)

const pillSurfaceScrolled = cn(
  'bg-surface/95 shadow-[0_14px_38px_-12px_rgba(6,16,21,0.25),inset_0_1px_0_rgba(255,255,255,0.7)]',
  'dark:bg-[#141418]/95 dark:shadow-[0_18px_44px_-10px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.08)]',
)

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('top')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!isHome) return

    const ids = sectionLinks.map((s) => s.id)
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0, 0.25, 0.5, 1] },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [isHome, location.hash])

  const activeLabel =
    sectionLinks.find((s) => s.id === activeSection)?.label ?? 'Menu'

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex flex-col items-center px-3 pt-4 sm:px-6 sm:pt-5">
      <div className="pointer-events-auto relative flex max-w-full items-center gap-2">
        {/* Left Pill — Brand + Navigation */}
        <div className={cn(pillSurface, scrolled && pillSurfaceScrolled, 'gap-1 pr-1.5')}>
          <Link
            to="/#top"
            onClick={() => setMobileMenuOpen(false)}
            className="flex shrink-0 items-center gap-2 rounded-full py-0.5 pl-1 pr-2 transition-opacity duration-200 hover:opacity-85"
            aria-label={`${site.name} home`}
          >
            <img
              src="/images/hero.jpg"
              alt=""
              className="h-7 w-7 rounded-full object-cover object-[center_30%] ring-1 ring-line/80 dark:ring-white/15"
            />
            <span className="font-display text-sm font-semibold tracking-tight text-ink dark:text-ink-inverse">
              {site.name}
            </span>
          </Link>

          {/* Desktop links */}
          <nav className="hidden items-center gap-0.5 md:flex" aria-label="Sections">
            {sectionLinks.map((link) => {
              const active = isHome && activeSection === link.id
              return (
                <Link
                  key={link.id}
                  to={`/#${link.id}`}
                  aria-current={active ? 'location' : undefined}
                  className={cn(
                    'relative z-10 rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors duration-200',
                    active
                      ? 'text-ink dark:text-ink-inverse'
                      : 'text-ink-muted hover:text-ink dark:text-ink-faint dark:hover:text-ink-inverse',
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      className={cn(
                        'absolute inset-0 -z-10 rounded-full',
                        'bg-surface-muted/95 ring-1 ring-line/80',
                        'dark:bg-white/[0.09] dark:ring-white/[0.08]',
                      )}
                      aria-hidden="true"
                    />
                  )}
                  {link.label}
                </Link>
              )
            })}
          </nav>

          {/* Mobile section dropdown trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle sections menu"
            className={cn(
              'inline-flex h-8 items-center gap-1 rounded-full px-2.5 text-xs font-medium transition-colors md:hidden',
              'bg-surface-muted/85 text-ink dark:bg-white/[0.08] dark:text-ink-inverse',
            )}
          >
            <span>{isHome ? activeLabel : 'Sections'}</span>
            <svg
              className={cn(
                'h-3.5 w-3.5 text-ink-faint transition-transform duration-200',
                mobileMenuOpen && 'rotate-180',
              )}
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="m6 9 6 6 6-6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        {/* Right Pill — Theme toggle */}
        <div className={cn(pillSurface, scrolled && pillSurfaceScrolled)}>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} compact />
        </div>
      </div>

      {/* Mobile floating sections popover */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Mobile sections"
            className={cn(
              'pointer-events-auto mt-2 flex flex-wrap items-center justify-center gap-1 rounded-2xl border p-1.5 backdrop-blur-2xl md:hidden',
              'border-line/90 bg-surface/95 shadow-[0_14px_32px_-12px_rgba(6,16,21,0.22)]',
              'dark:border-white/[0.1] dark:bg-[#141418]/95 dark:shadow-[0_18px_40px_-10px_rgba(0,0,0,0.8)]',
            )}
          >
            {sectionLinks.map((link) => {
              const active = isHome && activeSection === link.id
              return (
                <Link
                  key={link.id}
                  to={`/#${link.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    'rounded-full px-3 py-1.5 text-xs font-medium transition-colors',
                    active
                      ? 'bg-ink text-surface dark:bg-ink-inverse dark:text-surface-dark'
                      : 'text-ink-muted hover:bg-surface-muted hover:text-ink dark:text-ink-faint dark:hover:bg-white/[0.08] dark:hover:text-ink-inverse',
                  )}
                >
                  {link.label}
                </Link>
              )
            })}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
