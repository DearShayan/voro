import { Link } from 'react-router-dom'
import { Badge } from '../ui/Badge'
import { formatDate } from '../../lib/format'
import type { Note } from '../../types'

interface NoteCardProps {
  note: Note
}

export function NoteCard({ note }: NoteCardProps) {
  return (
    <article className="border-b border-line py-6 last:border-b-0 dark:border-line-dark">
      <div className="mb-2 flex flex-wrap items-center gap-2 text-sm text-ink-muted dark:text-ink-faint">
        <time dateTime={note.date}>{formatDate(note.date)}</time>
        {note.tags.map((tag) => (
          <Badge key={tag}>{tag}</Badge>
        ))}
      </div>
      <h2 className="mb-2 font-display text-xl font-semibold">
        <Link
          to={`/notes/${note.slug}`}
          className="text-ink transition-colors duration-theme hover:text-accent dark:text-ink-inverse"
        >
          {note.title}
        </Link>
      </h2>
      <p className="text-ink-muted dark:text-ink-faint">{note.excerpt}</p>
    </article>
  )
}
