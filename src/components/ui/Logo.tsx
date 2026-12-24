import { cn } from '../../lib/cn'
import { site } from '../../data/site'

interface LogoProps {
  className?: string
  withWordmark?: boolean
  size?: 'sm' | 'md' | 'lg'
}

const sizeMap = {
  sm: { mark: 'h-8 w-8', word: 'text-lg', gap: 'gap-2.5' },
  md: { mark: 'h-9 w-9', word: 'text-xl', gap: 'gap-3' },
  lg: { mark: 'h-11 w-11', word: 'text-2xl', gap: 'gap-3' },
} as const

/**
 * Shayan mark — open spiral (no plate/shape), aqua accent core.
 */
export function Logo({ className, withWordmark = true, size = 'sm' }: LogoProps) {
  const s = sizeMap[size]

  return (
    <span className={cn('inline-flex items-center', s.gap, className)}>
      <LogoMark className={cn('shrink-0', s.mark)} />
      {withWordmark && (
        <span
          className={cn(
            'font-display font-semibold tracking-tight text-ink dark:text-ink-inverse',
            s.word,
          )}
        >
          {site.name}
        </span>
      )}
    </span>
  )
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Outer orbit — thin dashed ring */}
      <circle
        cx="24"
        cy="24"
        r="20"
        className="stroke-ink/15 dark:stroke-white/20"
        strokeWidth="1.25"
        strokeDasharray="1.5 4.5"
      />

      {/* Mid orbit */}
      <circle
        cx="24"
        cy="24"
        r="14.5"
        className="stroke-ink/20 dark:stroke-white/25"
        strokeWidth="1"
      />

      {/* Main spiral arm — bold accent */}
      <path
        d="M24 5.5
           C34.5 5.5 42 14.2 40.2 24.2
           C38.6 32.8 31.2 38.8 22.8 38.5
           C16.2 38.2 11.2 33.6 10.8 27.2
           C10.5 22.2 13.8 18.2 18.6 17.6
           C22.2 17.2 25 19.4 25.4 22.8
           C25.6 25 24.2 26.6 22.2 26.8"
        stroke="#2ec4b6"
        strokeWidth="2.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Secondary spiral whisper */}
      <path
        d="M24 11
           C31.2 11 36.5 17 35.2 23.8
           C34.2 29.2 29.6 32.8 24.2 32.6
           C20.5 32.4 17.8 30 17.6 26.8"
        stroke="#2ec4b6"
        strokeWidth="1.35"
        strokeLinecap="round"
        fill="none"
        opacity="0.4"
      />

      {/* Leading tip bead on outer path */}
      <circle cx="24" cy="5.5" r="2.4" fill="#2ec4b6" />

      {/* Core */}
      <circle cx="24" cy="24" r="3.4" fill="#2ec4b6" />
      <circle
        cx="24"
        cy="24"
        r="1.35"
        className="fill-surface dark:fill-surface-dark"
      />
    </svg>
  )
}
