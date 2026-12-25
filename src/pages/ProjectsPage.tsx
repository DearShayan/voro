import { motion } from 'framer-motion'
import { ProjectCard } from '../components/projects/ProjectCard'
import { PageMeta } from '../components/seo/PageMeta'
import { ProjectCardSkeleton } from '../components/ui/Skeleton'
import { projects } from '../data/projects'
import { site } from '../data/site'
import { useDeferredData } from '../hooks/useDeferredData'

export function ProjectsPage() {
  const { data, loading } = useDeferredData(projects)

  return (
    <>
      <PageMeta
        title="Projects"
        description={`${site.fullName} — tools, experiments, and shipped work.`}
        path="/projects"
      />

      <div className="mx-auto w-full max-w-4xl">
      <motion.header
        className="mb-7 text-center sm:mb-8"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="font-display text-2xl font-semibold tracking-tight text-ink dark:text-ink-inverse sm:text-3xl">
          Projects
        </h1>
        <p className="mx-auto mt-2 max-w-md text-sm text-ink-muted dark:text-ink-faint">
          Selected builds and experiments from my shelf.
        </p>
      </motion.header>

      {loading ? (
        <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <li key={i}>
              <ProjectCardSkeleton />
            </li>
          ))}
        </ul>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {(data ?? []).map((project, i) => (
            <li key={project.id}>
              <ProjectCard project={project} index={i} />
            </li>
          ))}
        </ul>
      )}
      </div>
    </>
  )
}