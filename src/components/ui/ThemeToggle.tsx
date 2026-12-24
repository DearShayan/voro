import type { MouseEvent } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/cn'
import type { Theme } from '../../types'

interface ThemeToggleProps {
  theme: Theme
  onToggle: (event?: MouseEvent<HTMLButtonElement>) => void
  compact?: boolean
  className?: string
}

export function ThemeToggle({
  theme,
  onToggle,
  compact = false,
  className,
}: ThemeToggleProps) {
  const isDark = theme === 'dark'
  const label = isDark ? 'Switch to light mode' : 'Switch to dark mode'

  if (compact) {
    return (
      <button
        type="button"
        onClick={(e) => onToggle(e)}
        aria-label={label}
        title={label}
        aria-pressed={isDark}
        className={cn(
          'group relative inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full',
          'text-ink-muted transition-all duration-200',
          'hover:bg-surface-muted hover:text-ink active:scale-[0.94]',
          'dark:text-ink-faint dark:hover:bg-surface-dark-muted dark:hover:text-ink-inverse',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
          className,
        )}
      >
        <motion.span
          key={theme}
          initial={{ scale: 0.7, rotate: -30, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-center"
        >
          {isDark ? <SunIcon className="h-4 w-4" /> : <MoonIcon className="h-4 w-4" />}
        </motion.span>
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={(e) => onToggle(e)}
      aria-label={label}
      title={label}
      aria-pressed={isDark}
      className={cn(
        'group relative inline-flex h-9 w-[4.25rem] shrink-0 items-center justify-between rounded-full border p-1',
        'border-line/90 bg-surface-muted/90 text-ink-muted shadow-[inset_0_1px_2px_rgba(6,16,21,0.06)]',
        'transition-all duration-200 hover:border-accent/50 hover:shadow-[0_0_0_3px_rgba(226,168,86,0.16)]',
        'active:scale-[0.96]',
        'dark:border-line-dark dark:bg-surface-dark-muted/90 dark:text-ink-faint',
        'dark:shadow-[inset_0_1px_3px_rgba(0,0,0,0.45)] dark:hover:border-accent/45',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface dark:focus-visible:ring-offset-surface-dark',
        className,
      )}
    >
      <motion.span
        aria-hidden="true"
        layout
        transition={{ type: 'spring', stiffness: 520, damping: 34 }}
        className={cn(
          'absolute top-1 flex h-7 w-7 items-center justify-center rounded-full',
          'bg-surface-raised text-amber-500 shadow-[0_1px_4px_rgba(6,16,21,0.16),inset_0_1px_0_rgba(255,255,255,0.8)]',
          'dark:bg-surface-dark-raised dark:text-accent dark:shadow-[0_2px_8px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.08)]',
          isDark ? 'left-[calc(100%-2rem)]' : 'left-1',
        )}
      >
        {isDark ? <MoonIcon className="h-3.5 w-3.5" /> : <SunIcon className="h-3.5 w-3.5" />}
      </motion.span>

      <span className="relative z-10 flex h-7 w-7 items-center justify-center">
        <SunIcon
          className={cn(
            'h-3.5 w-3.5 transition-opacity duration-200',
            isDark ? 'opacity-45 group-hover:opacity-80' : 'opacity-0',
          )}
        />
      </span>
      <span className="relative z-10 flex h-7 w-7 items-center justify-center">
        <MoonIcon
          className={cn(
            'h-3.5 w-3.5 transition-opacity duration-200',
            isDark ? 'opacity-0' : 'opacity-45 group-hover:opacity-80',
          )}
        />
      </span>
    </button>
  )
}

function SunIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M12 2.5v2.2M12 19.3v2.2M4.93 4.93l1.56 1.56M17.51 17.51l1.56 1.56M2.5 12h2.2M19.3 12h2.2M4.93 19.07l1.56-1.56M17.51 6.49l1.56-1.56"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  )
}

function MoonIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20.354 15.354A9 9 0 0 1 8.646 3.646 9.003 9.003 0 0 0 12 21a9.003 9.003 0 0 0 8.354-5.646Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
