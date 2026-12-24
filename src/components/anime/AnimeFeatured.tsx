import { motion } from 'framer-motion'
import type { AnimeEntry } from '../../types'
import { capitalize } from '../../lib/format'

interface AnimeFeaturedProps {
  entries: AnimeEntry[]
}

export function AnimeFeatured({ entries }: AnimeFeaturedProps) {
  if (entries.length === 0) return null
  const [lead, ...rest] = entries

  return (
    <section className="space-y-8">
      <div>
        <div className="mb-3 flex items-center gap-4">
          <span className="font-display text-xs tabular-nums text-ink-faint">01</span>
          <span className="h-px w-8 bg-line dark:bg-line-dark" aria-hidden="true" />
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-ink-muted dark:text-ink-faint">
            Shelf
          </p>
        </div>
        <h2 className="font-display text-2xl font-medium tracking-tight text-ink dark:text-ink-inverse sm:text-3xl">
          Favorites
        </h2>
        <p className="mt-2 max-w-md text-sm text-ink-muted dark:text-ink-faint">
          Titles that stayed with me after the credits.
        </p>
      </div>

      <motion.article
        className="group relative grid overflow-hidden rounded-2xl border border-line bg-surface-raised dark:border-line-dark dark:bg-surface-dark-raised lg:grid-cols-[0.9fr_1.1fr]"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.45 }}
      >
        <div className="relative aspect-[16/11] overflow-hidden lg:aspect-auto lg:min-h-[22rem]">
          <img
            src={lead.coverImage}
            alt=""
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-dark/50 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-surface-dark/20" />
          <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-[11px] font-medium text-[#061015]">
            Top pick
          </span>
        </div>
        <div className="flex flex-col justify-center p-6 sm:p-8">
          <p className="text-xs uppercase tracking-[0.18em] text-accent">
            {lead.year}
            {lead.genres?.[0] ? ` · ${lead.genres[0]}` : ''}
          </p>
          <h3 className="mt-3 font-display text-2xl font-medium tracking-tight text-ink dark:text-ink-inverse sm:text-3xl">
            {lead.title}
          </h3>
          {lead.blurb && (
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-muted dark:text-ink-faint sm:text-base">
              {lead.blurb}
            </p>
          )}
          <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-ink-muted dark:text-ink-faint">
            {lead.rating != null && (
              <span className="font-medium text-accent">★ {lead.rating.toFixed(1)}</span>
            )}
            <span>{capitalize(lead.status)}</span>
            {lead.genres?.slice(0, 3).map((genre) => (
              <span
                key={genre}
                className="rounded-full border border-line px-2.5 py-0.5 text-xs dark:border-line-dark"
              >
                {genre}
              </span>
            ))}
          </div>
        </div>
      </motion.article>

      {rest.length > 0 && (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((entry, i) => (
            <motion.li
              key={entry.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <article className="group h-full overflow-hidden rounded-xl border border-line bg-surface-raised transition-colors duration-theme hover:border-accent/35 dark:border-line-dark dark:bg-surface-dark-raised">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={entry.coverImage}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  {entry.rating != null && (
                    <span className="absolute bottom-3 left-3 rounded-full bg-black/55 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                      ★ {entry.rating.toFixed(1)}
                    </span>
                  )}
                </div>
                <div className="space-y-2 p-4">
                  <h3 className="font-medium leading-snug text-ink dark:text-ink-inverse">
                    {entry.title}
                  </h3>
                  {entry.blurb && (
                    <p className="line-clamp-2 text-sm text-ink-muted dark:text-ink-faint">
                      {entry.blurb}
                    </p>
                  )}
                  <p className="text-xs text-ink-faint">
                    {entry.year}
                    {entry.genres?.[0] ? ` · ${entry.genres[0]}` : ''}
                  </p>
                </div>
              </article>
            </motion.li>
          ))}
        </ul>
      )}
    </section>
  )
}
