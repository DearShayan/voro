import { motion } from 'framer-motion'
import { games } from '../../data/games'
import { Badge } from '../ui/Badge'
import { capitalize } from '../../lib/format'
import type { GameStatus } from '../../types/game'

const statusTone: Record<GameStatus, 'accent' | 'success' | 'neutral' | 'warning'> = {
  playing: 'accent',
  completed: 'success',
  backlog: 'neutral',
  dropped: 'warning',
}

/** Featured games for the landing — section 3 */
export function GamesSection() {
  const featured = games.slice(0, 6)

  return (
    <section
      id="games"
      className="scroll-mt-24 border-b border-line bg-surface transition-colors duration-theme dark:border-line-dark dark:bg-surface-dark"
    >
      <div className="mx-auto max-w-content px-4 py-24 sm:px-6 sm:py-32">
        <div className="mb-14 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-4 flex items-center gap-4">
              <span className="font-display text-xs tabular-nums text-ink-faint">03</span>
              <span className="h-px w-8 bg-line dark:bg-line-dark" aria-hidden="true" />
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-ink-muted dark:text-ink-faint">
                Games
              </p>
            </div>
            <h2 className="pb-[0.08em] font-display text-3xl font-bold leading-[1.35] tracking-tight text-ink dark:text-ink-inverse sm:text-[2.5rem] sm:leading-[1.35]">
              Currently in rotation.
            </h2>
            <p className="mt-3 max-w-md text-ink-muted dark:text-ink-faint">
              A short shelf of what I am playing, finished, or saving for later.
            </p>
          </div>
        </div>

        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-5">
          {featured.map((game, i) => (
            <motion.li
              key={game.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <article className="group">
                <div className="aspect-[3/4] overflow-hidden rounded-md border border-line bg-surface-muted dark:border-line-dark dark:bg-surface-dark-muted">
                  <img
                    src={game.coverImage}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-3 space-y-1.5">
                  <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-ink dark:text-ink-inverse">
                    {game.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Badge tone={statusTone[game.status]}>{capitalize(game.status)}</Badge>
                    <span className="text-[11px] text-ink-faint">{game.platform}</span>
                  </div>
                  {game.rating != null && (
                    <p className="text-xs text-ink-muted dark:text-ink-faint">
                      ★ {game.rating.toFixed(1)}
                      {game.hours != null ? ` · ${game.hours}h` : ''}
                    </p>
                  )}
                </div>
              </article>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
