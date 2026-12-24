import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { pageLinks } from '../../data/nav'
import type { PageIcon } from '../../data/nav'
import { cn } from '../../lib/cn'
import { PageIcon3D } from './PageIcon3D'

const RADIUS = 96
/** Arc opens to the right from the left-edge trigger (degrees). */
const ARC_START = -72
const ARC_END = 72

type NavPage = { to: string; label: string; icon: PageIcon }

function radialOffset(index: number, total: number) {
  const angleDeg = total <= 1 ? 0 : ARC_START + ((ARC_END - ARC_START) * index) / (total - 1)
  const rad = (angleDeg * Math.PI) / 180
  return { x: Math.cos(rad) * RADIUS, y: Math.sin(rad) * RADIUS }
}

/**
 * Left-edge radial page menu — tap the hub to fan pages out in an arc.
 */
export function CornerSidebar() {
  const location = useLocation()
  const [open, setOpen] = useState(false)

  const pages = useMemo<NavPage[]>(
    () => [{ to: '/', label: 'Home', icon: 'home' }, ...pageLinks],
    [],
  )

  const current = useMemo(() => {
    if (location.pathname === '/') return pages[0]
    return pages.find((p) => p.to !== '/' && location.pathname.startsWith(p.to)) ?? pages[0]
  }, [location.pathname, pages])

  const close = useCallback(() => setOpen(false), [])

  useEffect(() => {
    close()
  }, [location.pathname, close])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, close])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.button
            type="button"
            aria-label="Close pages menu"
            className="fixed inset-0 z-40 bg-[#0c0b0b]/40 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={close}
          />
        )}
      </AnimatePresence>

      <div
        className="fixed left-4 top-1/2 z-50 -translate-y-1/2 sm:left-5"
        role="presentation"
      >
        <nav aria-label="Pages" className="relative h-14 w-14">
          <AnimatePresence>
            {open &&
              pages.map((link, index) => {
                const { x, y } = radialOffset(index, pages.length)
                const active =
                  link.to === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(link.to)
                return (
                  <motion.div
                    key={link.to}
                    className="absolute left-1/2 top-1/2 z-0"
                    initial={{ opacity: 0, scale: 0.2, x: '-50%', y: '-50%' }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      x: `calc(-50% + ${x}px)`,
                      y: `calc(-50% + ${y}px)`,
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.2,
                      x: '-50%',
                      y: '-50%',
                      transition: { delay: (pages.length - 1 - index) * 0.04 },
                    }}
                    transition={{
                      type: 'spring',
                      stiffness: 420,
                      damping: 26,
                      delay: index * 0.07,
                    }}
                  >
                    <Link
                      to={link.to}
                      title={link.label}
                      onClick={close}
                      className={cn(
                        'group relative flex h-12 w-12 items-center justify-center rounded-full border shadow-lg backdrop-blur-md transition-colors duration-theme',
                        'border-line bg-surface/95 dark:border-line-dark dark:bg-surface-dark/95',
                        active
                          ? 'border-accent/60 bg-accent/15 text-accent ring-2 ring-accent/25'
                          : 'text-ink-muted hover:border-accent/50 hover:text-accent dark:text-ink-faint',
                      )}
                    >
                      <PageIcon3D name={link.icon} active={active} />
                      <span
                        className={cn(
                          'pointer-events-none absolute left-full top-1/2 ml-2 -translate-y-1/2 whitespace-nowrap rounded-md px-2 py-1',
                          'text-xs font-medium opacity-0 transition-opacity duration-150',
                          'border border-line bg-surface/95 text-ink shadow-md',
                          'dark:border-line-dark dark:bg-surface-dark/95 dark:text-ink-inverse',
                          'group-hover:opacity-100',
                        )}
                      >
                        {link.label}
                      </span>
                    </Link>
                  </motion.div>
                )
              })}
          </AnimatePresence>

          <motion.button
            type="button"
            aria-label={open ? 'Close pages menu' : 'Open pages menu'}
            aria-expanded={open}
            aria-haspopup="true"
            onClick={() => setOpen((v) => !v)}
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 28 }}
            className={cn(
              'relative z-10 flex h-14 w-14 items-center justify-center rounded-full border shadow-[0_8px_28px_-10px_rgba(26,25,23,0.35)] backdrop-blur-xl transition-colors duration-theme',
              'border-line bg-surface/95 dark:border-line-dark dark:bg-surface-dark/95 dark:shadow-[0_8px_32px_-8px_rgba(0,0,0,0.65)]',
              open
                ? 'border-accent/50 text-accent'
                : 'text-ink hover:border-accent/40 hover:text-accent dark:text-ink-inverse',
            )}
          >
            <AnimatePresence mode="wait" initial={false}>
              {open ? (
                <motion.span
                  key="close"
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.15 }}
                >
                  <CloseIcon />
                </motion.span>
              ) : (
                <motion.span
                  key="hub"
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.15 }}
                  className="flex items-center justify-center"
                >
                  <PageIcon3D name={current.icon} active />
                </motion.span>
              )}
            </AnimatePresence>
            {!open && (
              <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_10px_rgba(46,196,182,0.65)]" />
            )}
          </motion.button>
        </nav>
      </div>
    </>
  )
}

function CloseIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}