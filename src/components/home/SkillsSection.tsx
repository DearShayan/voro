import { motion } from 'framer-motion'
import { skillGroups } from '../../data/skills'
import { cn } from '../../lib/cn'

/** Core stack & capabilities for the landing — section 2 */
export function SkillsSection() {
  return (
    <section
      id="skills"
      className="scroll-mt-24 border-b border-line bg-surface transition-colors duration-theme dark:border-line-dark dark:bg-surface-dark"
    >
      <div className="mx-auto max-w-content px-4 py-24 sm:px-6 sm:py-32">
        <motion.div
          className="mb-14 flex flex-col gap-4 sm:mb-16 sm:flex-row sm:items-end sm:justify-between"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
        >
          <div>
            <div className="mb-4 flex items-center gap-4">
              <span className="font-display text-xs tabular-nums text-ink-faint">02</span>
              <span className="h-px w-8 bg-line dark:bg-line-dark" aria-hidden="true" />
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-ink-muted dark:text-ink-faint">
                My Skills
              </p>
            </div>
            <h2 className="pb-[0.08em] font-display text-3xl font-bold leading-[1.35] tracking-tight text-ink dark:text-ink-inverse sm:text-[2.5rem] sm:leading-[1.35]">
              Tools I build with.
            </h2>
            <p className="mt-3 max-w-md text-ink-muted dark:text-ink-faint">
              The languages, frameworks, and habits I reach for when shipping new work.
            </p>
          </div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink-faint sm:text-right">
            Core &amp; supporting stack
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-3">
          {skillGroups.map((group, groupIndex) => (
            <motion.article
              key={group.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: groupIndex * 0.06 }}
              className="flex flex-col rounded-xl border border-line bg-surface-raised/70 p-6 transition-colors duration-theme hover:border-line-strong dark:border-line-dark dark:bg-surface-dark-raised/60 dark:hover:border-line-dark-strong sm:p-7"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-display text-xs tabular-nums text-accent">
                  {group.index}
                </span>
                <span className="h-px flex-1 bg-line dark:bg-line-dark" aria-hidden="true" />
              </div>

              <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-ink dark:text-ink-inverse">
                {group.category}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted dark:text-ink-faint">
                {group.summary}
              </p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li
                    key={skill.name}
                    className={cn(
                      'inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-sm transition-colors duration-theme',
                      skill.primary
                        ? 'border-accent/25 bg-accent-muted/50 font-medium text-ink dark:border-accent/30 dark:bg-accent-dark-muted/40 dark:text-ink-inverse'
                        : 'border-line bg-surface-muted/60 text-ink-muted dark:border-line-dark dark:bg-surface-dark-muted/60 dark:text-ink-faint',
                    )}
                  >
                    {skill.primary && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                    )}
                    <span>{skill.name}</span>
                    {skill.note && (
                      <span className="text-[11px] text-ink-faint">
                        · {skill.note}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
