import ReactMarkdown from 'react-markdown'
import { Link, useParams } from 'react-router-dom'
import { Badge } from '../components/ui/Badge'
import { PageMeta } from '../components/seo/PageMeta'
import { getNoteBySlug } from '../data/notes'
import { formatDate } from '../lib/format'
import { NotFoundPage } from './NotFoundPage'

export function NoteDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const note = slug ? getNoteBySlug(slug) : undefined

  if (!note) {
    return <NotFoundPage />
  }

  return (
    <>
      <PageMeta
        title={note.title}
        description={note.excerpt}
        path={`/notes/${note.slug}`}
      />

      <Link
        to="/notes"
        className="mb-8 inline-block text-sm text-ink-muted transition-colors duration-theme hover:text-accent dark:text-ink-faint"
      >
        ← All notes
      </Link>

      <header className="mb-8 border-b border-line pb-8 dark:border-line-dark">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-sm text-ink-muted dark:text-ink-faint">
          <time dateTime={note.date}>{formatDate(note.date)}</time>
          {note.tags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-ink dark:text-ink-inverse sm:text-3xl">
          {note.title}
        </h1>
      </header>

      <article className="prose-vortex max-w-none">
        <ReactMarkdown
          components={{
            h1: ({ children }) => (
              <h1 className="mb-4 mt-8 font-display text-2xl font-bold text-ink first:mt-0 dark:text-ink-inverse">
                {children}
              </h1>
            ),
            h2: ({ children }) => (
              <h2 className="mb-3 mt-8 font-display text-xl font-semibold text-ink dark:text-ink-inverse">
                {children}
              </h2>
            ),
            p: ({ children }) => (
              <p className="mb-4 leading-relaxed text-ink-muted dark:text-ink-faint">
                {children}
              </p>
            ),
            ul: ({ children }) => (
              <ul className="mb-4 list-disc space-y-1 pl-5 text-ink-muted dark:text-ink-faint">
                {children}
              </ul>
            ),
            ol: ({ children }) => (
              <ol className="mb-4 list-decimal space-y-1 pl-5 text-ink-muted dark:text-ink-faint">
                {children}
              </ol>
            ),
            li: ({ children }) => <li className="leading-relaxed">{children}</li>,
            strong: ({ children }) => (
              <strong className="font-semibold text-ink dark:text-ink-inverse">
                {children}
              </strong>
            ),
            code: ({ children }) => (
              <code className="rounded-sm bg-surface-muted px-1 py-0.5 text-sm text-accent dark:bg-surface-dark-muted">
                {children}
              </code>
            ),
            a: ({ href, children }) => (
              <a
                href={href}
                className="text-accent underline-offset-2 hover:underline"
                target="_blank"
                rel="noreferrer noopener"
              >
                {children}
              </a>
            ),
          }}
        >
          {note.content}
        </ReactMarkdown>
      </article>
    </>
  )
}
