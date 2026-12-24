import type { Note } from '../types'

/**
 * Notes / blog posts with Markdown bodies.
 * To add a note: append an object below (unique slug, ISO date, tags, excerpt, content).
 * Tip: skip a top-level `# Title` in content — the page already renders `title`.
 */
export const notes: Note[] = [
  {
    slug: 'welcome-to-voro',
    title: 'Welcome to Voro',
    date: '2026-03-01',
    tags: ['meta', 'site'],
    excerpt: 'Why this site exists and what you will find here.',
    content: `This is my personal corner of the web — projects, anime, short notes, and a Discord card if you want to hang out.

## What to expect

- **Projects** — things I have built or am building
- **Anime** — a living list of what I am watching
- **Notes** — short posts like this one

No newsletter. No fluff. Just a place that stays out of the way.
`,
  },
  {
    slug: 'ship-small',
    title: 'Ship small, iterate often',
    date: '2026-02-18',
    tags: ['process', 'dev'],
    excerpt: 'A short reminder that momentum beats perfection.',
    content: `The best personal projects I have finished started as something embarrassingly small.

## Rules I try to follow

1. Ship a thin vertical slice first
2. Write the README while the idea is still fresh
3. Delete features that do not earn their keep

Perfection is a great way to never publish anything.
`,
  },
  {
    slug: 'dark-mode-without-flash',
    title: 'Dark mode without the flash',
    date: '2026-01-22',
    tags: ['css', 'ux'],
    excerpt: 'A tiny inline script beats a late React effect for theme preference.',
    content: `If you toggle \`dark\` on \`<html>\` inside React, users often see a light flash on first paint.

## The fix

Run a blocking script in \`index.html\` that:

1. Reads \`localStorage\`
2. Falls back to \`prefers-color-scheme\`
3. Adds the \`dark\` class before the app mounts

Then keep your React theme toggle in sync with that same storage key.
`,
  },
  {
    slug: 'anime-api-later',
    title: 'Why mock data first',
    date: '2025-12-10',
    tags: ['architecture'],
    excerpt: 'Start with typed local data so UI work is not blocked on APIs.',
    content: `The anime and projects pages here read from typed TypeScript modules.

That means:

- The UI can ship immediately
- Types already mirror what an API would return
- Swapping in AniList or a CMS is a data-layer change, not a rewrite
`,
  },
]

export function getNoteBySlug(slug: string): Note | undefined {
  return notes.find((note) => note.slug === slug)
}
