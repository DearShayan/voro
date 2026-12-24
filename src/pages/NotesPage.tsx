import { NoteCard } from '../components/notes/NoteCard'
import { PageMeta } from '../components/seo/PageMeta'
import { notes } from '../data/notes'

export function NotesPage() {
  const sorted = [...notes].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  )

  return (
    <>
      <PageMeta
        title="Notes"
        description="Short posts and notes — process, design, and whatever I'm thinking about."
        path="/notes"
      />

      <header className="mb-6">
        <h1 className="mb-2 font-display text-2xl font-bold tracking-tight text-ink dark:text-ink-inverse sm:text-3xl">
          Notes
        </h1>
        <p className="max-w-xl text-ink-muted dark:text-ink-faint">
          Short writing. Add posts in{' '}
          <code className="text-sm text-accent">src/data/notes.ts</code>.
        </p>
      </header>

      <div>
        {sorted.map((note) => (
          <NoteCard key={note.slug} note={note} />
        ))}
      </div>
    </>
  )
}
