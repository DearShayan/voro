import { Badge } from '../ui/Badge'
import { Card } from '../ui/Card'
import type { Project } from '../../types'

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card
      padding={false}
      className="flex h-full flex-col overflow-hidden transition-colors duration-theme hover:border-line-strong dark:hover:border-line-dark-strong"
    >
      {project.coverImage && (
        <div className="aspect-[16/9] overflow-hidden bg-surface-muted dark:bg-surface-dark-muted">
          <img
            src={project.coverImage}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-ink dark:text-ink-inverse">
            {project.title}
          </h3>
          {project.featured && <Badge tone="accent">Featured</Badge>}
        </div>
        <p className="flex-1 text-sm text-ink-muted dark:text-ink-faint">
          {project.description}
        </p>
        <ul className="flex flex-wrap gap-1.5">
          {project.tech.map((tag) => (
            <li key={tag}>
              <Badge>{tag}</Badge>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-3 pt-1 text-sm">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="font-medium text-accent transition-colors duration-theme hover:text-accent-hover"
            >
              GitHub →
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target={project.liveUrl.startsWith('/') ? undefined : '_blank'}
              rel={project.liveUrl.startsWith('/') ? undefined : 'noreferrer noopener'}
              className="font-medium text-ink-muted transition-colors duration-theme hover:text-ink dark:text-ink-faint dark:hover:text-ink-inverse"
            >
              Live demo →
            </a>
          )}
        </div>
      </div>
    </Card>
  )
}
