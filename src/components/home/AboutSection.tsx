import { motion } from 'framer-motion'
import { site } from '../../data/site'

const pillars = [
  {
    index: '01',
    label: 'Build',
    title: 'Ship the thin slice',
    body: 'Start with the smallest useful version. Publish early, then let real use decide what deserves more time.',
  },
  {
    index: '02',
    label: 'Watch',
    title: 'Quiet over loud',
    body: 'Interfaces should feel calm. If a flourish does not earn its keep, it is removed without ceremony.',
  },
  {
    index: '03',
    label: 'Write',
    title: 'Craft compounds',
    body: 'Tools and taste improve together. The site stays a living workspace — not a museum.',
  },
] as const

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 overflow-hidden border-y border-line bg-surface-muted/40 transition-colors duration-theme dark:border-line-dark dark:bg-surface-dark-muted/25"
    >
      <div className="relative mx-auto max-w-content px-4 py-24 sm:px-6 sm:py-28 lg:py-32">
        {/* Header row */}
        <motion.div
          className="mb-14 flex flex-col gap-4 sm:mb-16 sm:flex-row sm:items-end sm:justify-between"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
        >
          <div className="flex items-center gap-4">
            <span className="font-display text-xs tabular-nums text-ink-faint">01</span>
            <span className="h-px w-8 bg-line dark:bg-line-dark" aria-hidden="true" />
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-ink-muted dark:text-ink-faint">
              Profile
            </p>
          </div>
          <p className="max-w-xs text-sm text-ink-faint sm:text-right">
            A short note on how I work — and what I leave out.
          </p>
        </motion.div>

        {/* Identity + copy */}
        <div className="grid items-start gap-12 lg:grid-cols-[13.5rem_minmax(0,1fr)] lg:gap-20">
          <motion.div
            className="mx-auto w-44 shrink-0 lg:mx-0 lg:w-full"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative aspect-square overflow-hidden rounded-full border border-line dark:border-line-dark">
              <img
                src="/images/hero.jpg"
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-[center_32%]"
              />
            </div>
            <div className="mt-5 text-center lg:text-left">
              <p className="font-display text-base font-semibold text-ink dark:text-ink-inverse">
                {site.fullName}
              </p>
              <p className="mt-0.5 text-sm text-ink-faint">{site.role}</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.06 }}
          >
            <h2 className="max-w-2xl pb-[0.08em] font-display text-[clamp(2rem,4.2vw,3.25rem)] font-bold leading-[1.25] tracking-tight text-ink dark:text-ink-inverse">
              Built for focus, not noise.
            </h2>

            <div className="mt-8 max-w-2xl space-y-4 border-l border-line pl-5 dark:border-line-dark sm:pl-6">
              <p className="text-pretty text-base leading-relaxed text-ink-muted dark:text-ink-faint sm:text-lg">
                {site.bio}
              </p>
              <p className="text-pretty text-base leading-relaxed text-ink-muted dark:text-ink-faint">
                I care about interfaces that feel inevitable — clear hierarchy, honest
                motion, and just enough personality to feel human.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Principles — editorial list, not ghost-word columns */}
        <div className="mt-20 sm:mt-24">
          <div className="mb-8 flex items-center gap-4">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-ink-faint">
              Principles
            </p>
            <span className="h-px flex-1 bg-line dark:bg-line-dark" aria-hidden="true" />
          </div>

          <ul className="divide-y divide-line dark:divide-line-dark">
            {pillars.map((item, i) => (
              <motion.li
                key={item.index}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="group grid gap-3 py-8 first:pt-0 last:pb-0 sm:grid-cols-[3.5rem_7rem_minmax(0,1fr)] sm:items-baseline sm:gap-8"
              >
                <span className="font-display text-sm tabular-nums text-accent">
                  {item.index}
                </span>
                <span className="text-sm font-medium uppercase tracking-[0.14em] text-ink-faint transition-colors duration-theme group-hover:text-ink dark:group-hover:text-ink-inverse">
                  {item.label}
                </span>
                <div className="min-w-0 max-w-xl">
                  <p className="font-display text-lg font-semibold text-ink dark:text-ink-inverse sm:text-xl">
                    {item.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted dark:text-ink-faint sm:text-base">
                    {item.body}
                  </p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
