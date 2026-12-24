import { motion } from 'framer-motion'
import { cn } from '../../lib/cn'

interface AnimeStatsProps {
  total: number
  watching: number
  completed: number
  planning: number
  mean: number | null
  favorites: number
}

export function AnimeStats({
  total,
  watching,
  completed,
  planning,
  mean,
  favorites,
}: AnimeStatsProps) {
  const segments = [
    { key: 'watching', count: watching, className: 'bg-accent' },
    { key: 'completed', count: completed, className: 'bg-emerald-500/80' },
    { key: 'planning', count: planning, className: 'bg-ink-faint/50' },
  ]
  const safeTotal = Math.max(total, 1)

  return (
    <motion.div
      className="rounded-2xl border border-line bg-surface-raised/80 p-5 backdrop-blur-sm dark:border-line-dark dark:bg-surface-dark-raised/70 sm:p-6"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.05 }}
    >
      <div className="grid gap-6 sm:grid-cols-3">
        <Stat label="On the shelf" value={String(total)} />
        <Stat label="Mean score" value={mean == null ? '—' : mean.toFixed(2)} />
        <Stat label="Favorites" value={String(favorites)} />
      </div>

      <div className="mt-6 h-2 overflow-hidden rounded-full bg-surface-muted dark:bg-surface-dark-muted">
        <div className="flex h-full w-full">
          {segments.map((segment) => (
            <div
              key={segment.key}
              className={cn('h-full transition-all duration-500', segment.className)}
              style={{ width: `${(segment.count / safeTotal) * 100}%` }}
            />
          ))}
        </div>
      </div>

      <ul className="mt-4 flex flex-wrap gap-2">
        {[
          { label: 'Watching', count: watching, dot: 'bg-accent' },
          { label: 'Completed', count: completed, dot: 'bg-emerald-500' },
          { label: 'Planning', count: planning, dot: 'bg-ink-faint' },
        ].map((item) => (
          <li
            key={item.label}
            className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-xs text-ink-muted dark:border-line-dark dark:text-ink-faint"
          >
            <span className={cn('h-1.5 w-1.5 rounded-full', item.dot)} aria-hidden="true" />
            {item.count} {item.label}
          </li>
        ))}
      </ul>
    </motion.div>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-ink-faint">{label}</p>
      <p className="mt-2 font-display text-3xl font-medium tracking-tight text-ink dark:text-ink-inverse">
        {value}
      </p>
    </div>
  )
}
