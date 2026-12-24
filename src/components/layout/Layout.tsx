import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { useTheme } from '../../hooks/useTheme'
import { cn } from '../../lib/cn'
import { PageTransition } from '../ui/PageTransition'
import { ScrollProgressBar } from '../ui/ScrollProgressBar'
import { CornerSidebar } from './CornerSidebar'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

export function Layout() {
  const { theme, toggleTheme } = useTheme()
  const location = useLocation()
  const isHome = location.pathname === '/'

  // Smooth-scroll to hash targets after client navigation
  useEffect(() => {
    if (!location.hash) return
    const id = location.hash.slice(1)
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 60)
    return () => window.clearTimeout(timer)
  }, [location.pathname, location.hash])

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollProgressBar />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <CornerSidebar />
      <main
        className={cn(
          'w-full flex-1',
          !isHome && 'mx-auto max-w-content px-4 pb-10 pt-28 sm:px-6 sm:pb-14 sm:pt-32',
        )}
      >
        <AnimatePresence mode="wait">
          <PageTransition key={location.pathname}>
            <Outlet />
          </PageTransition>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  )
}
