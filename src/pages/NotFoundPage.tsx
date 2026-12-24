import { Link } from 'react-router-dom'
import { PageMeta } from '../components/seo/PageMeta'
import { buttonClasses } from '../components/ui/Button'

export function NotFoundPage() {
  return (
    <>
      <PageMeta
        title="Not found"
        description="This page does not exist."
        path="/404"
      />

      <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
        <p className="mb-2 font-display text-sm font-medium uppercase tracking-[0.2em] text-accent">
          404
        </p>
        <h1 className="mb-3 font-display text-3xl font-bold text-ink dark:text-ink-inverse">
          Lost in the spiral
        </h1>
        <p className="mb-8 max-w-sm text-ink-muted dark:text-ink-faint">
          That page does not exist — or it drifted somewhere else.
        </p>
        <Link to="/" className={buttonClasses('primary')}>
          Back home
        </Link>
      </div>
    </>
  )
}
