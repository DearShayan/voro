import { motion } from 'framer-motion'
import type { Project } from '../../types'
import { getProjectTechVisual } from '../../lib/projectTechVisual'
import { cn } from '../../lib/cn'

interface ProjectCardProps {
  project: Project
  index?: number
}

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const visual = getProjectTechVisual(project.tech)
  const year = project.year ?? new Date().getFullYear()

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'flex h-full flex-col overflow-hidden rounded-lg border border-line bg-surface',
        'shadow-[0_8px_28px_-22px_rgba(0,0,0,0.45)] transition-[box-shadow,border-color] duration-300',
        'dark:border-line-dark dark:bg-[#141414]',
      )}
    >
      <div
        className={cn(
          'relative flex h-[4.75rem] items-center justify-center bg-gradient-to-br',
          visual.gradient,
        )}
      >
        {visual.iconUrl ? (
          <img
            src={visual.iconUrl}
            alt=""
            className="h-9 w-9 opacity-95 brightness-0 invert"
            loading="lazy"
          />
        ) : (
          <span className="font-display text-2xl font-bold text-white/90">{visual.initial}</span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 border-t border-line bg-surface p-3 dark:border-line-dark dark:bg-[#141414]">
        <div className="flex items-start justify-between gap-2">
          <h3 className="line-clamp-1 text-sm font-semibold leading-snug text-ink dark:text-ink-inverse sm:text-[0.9375rem]">
            {project.title}
          </h3>
          <span className="shrink-0 rounded-md border border-line bg-surface-muted/80 px-1.5 py-0.5 text-[10px] font-medium tabular-nums text-ink-faint dark:border-line-dark dark:bg-surface-dark-muted">
            {year}
          </span>
        </div>

        <p className="line-clamp-2 min-h-[2.25rem] text-[11px] leading-relaxed text-ink-muted dark:text-ink-faint sm:text-xs">
          {project.description}
        </p>

        <ul className="mt-auto flex flex-wrap gap-1.5 pt-0.5">
          {project.tech.map((tag) => (
            <li key={tag}>
              <span className="inline-block rounded-md border border-line bg-surface-muted/60 px-2 py-px text-[10px] font-medium text-ink-muted dark:border-line-dark dark:bg-surface-dark-muted/80 dark:text-ink-faint">
                {tag}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  )
}