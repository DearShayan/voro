import { PageMeta } from '../components/seo/PageMeta'
import { ProjectCard } from '../components/projects/ProjectCard'
import { ProjectCardSkeleton } from '../components/ui/Skeleton'
import { projects } from '../data/projects'
import { useDeferredData } from '../hooks/useDeferredData'

export function ProjectsPage() {
  const { data, loading } = useDeferredData(projects)

  return (
    <>
      <PageMeta
        title="Projects"
        description="Personal projects — tools, experiments, and things in progress."
        path="/projects"
      />

      <header className="mb-10">
        <h1 className="mb-2 font-display text-2xl font-bold tracking-tight text-ink dark:text-ink-inverse sm:text-3xl">
          Projects
        </h1>
        <p className="max-w-xl text-ink-muted dark:text-ink-faint">
          Selected work and experiments. Add new entries in{' '}
          <code className="text-sm text-accent">src/data/projects.ts</code>.
        </p>
      </header>

      {loading ? (
        <div className="grid gap-5 sm:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <ProjectCardSkeleton key={i} />
          ))}
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2">
          {data?.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </>
  )
}
