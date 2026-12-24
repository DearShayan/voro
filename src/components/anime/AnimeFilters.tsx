import { cn } from '../../lib/cn'
import type { AnimeStatus } from '../../types'
import { capitalize } from '../../lib/format'

export type AnimeFilter = 'all' | AnimeStatus
export type AnimeSort = 'title' | 'rating' | 'status'

interface AnimeFiltersProps {
  filter: AnimeFilter
  sort: AnimeSort
  onFilterChange: (value: AnimeFilter) => void
  onSortChange: (value: AnimeSort) => void
  counts: Record<AnimeFilter, number>
}

const filters: AnimeFilter[] = ['all', 'watching', 'completed', 'planning']

export function AnimeFilters({
  filter,
  sort,
  onFilterChange,
  onSortChange,
  counts,
}: AnimeFiltersProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by status">
        {filters.map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => onFilterChange(value)}
            className={cn(
              'rounded-full border px-3.5 py-1.5 text-sm transition-colors duration-theme',
              filter === value
                ? 'border-accent bg-accent/10 text-accent'
                : 'border-line text-ink-muted hover:border-line-strong hover:text-ink dark:border-line-dark dark:text-ink-faint dark:hover:text-ink-inverse',
            )}
          >
            {value === 'all' ? 'All' : capitalize(value)}
            <span className="ml-1.5 tabular-nums text-ink-faint">{counts[value]}</span>
          </button>
        ))}
      </div>

      <label className="flex items-center gap-2 text-sm text-ink-muted dark:text-ink-faint">
        <span>Sort</span>
        <select
          value={sort}
          onChange={(e) => onSortChange(e.target.value as AnimeSort)}
          className="rounded-full border border-line bg-surface-raised px-3 py-1.5 text-ink transition-colors duration-theme dark:border-line-dark dark:bg-surface-dark-raised dark:text-ink-inverse"
        >
          <option value="title">Title</option>
          <option value="rating">Rating</option>
          <option value="status">Status</option>
        </select>
      </label>
    </div>
  )
}
