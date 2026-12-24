import type { AnimeEntry, AnimeStatus } from '../../types'
import { capitalize } from '../../lib/format'
import { cn } from '../../lib/cn'

const statusTone: Record<AnimeStatus, string> = {
  watching: 'bg-accent',
  completed: 'bg-emerald-500',
  planning: 'bg-ink-faint',
}

interface AnimeCardProps {
  entry: AnimeEntry
}

export function AnimeCard({ entry }: AnimeCardProps) {
  return (
    <article className="group">
      <div className="relative aspect-[2/3] overflow-hidden rounded-xl border border-line bg-surface-muted dark:border-line-dark dark:bg-surface-dark-muted">
        <img
          src={entry.coverImage}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-3 pt-12">
          {entry.rating != null && (
            <p className="text-xs font-medium text-white">★ {entry.rating.toFixed(1)}</p>
          )}
        </div>
        <span
          className={cn(
            'absolute right-3 top-3 h-2 w-2 rounded-full ring-2 ring-black/30',
            statusTone[entry.status],
          )}
          title={capitalize(entry.status)}
          aria-label={capitalize(entry.status)}
        />
      </div>
      <div className="mt-3 space-y-1">
        <h3 className="line-clamp-2 text-sm font-medium leading-snug text-ink dark:text-ink-inverse">
          {entry.title}
        </h3>
        <p className="text-xs text-ink-faint">
          {capitalize(entry.status)}
          {entry.year ? ` · ${entry.year}` : ''}
        </p>
      </div>
    </article>
  )
}
