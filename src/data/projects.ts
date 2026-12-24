import type { Project } from '../types'

/** Personal projects — add new ones here. */
export const projects: Project[] = [
  {
    id: '1',
    title: 'Voro',
    description:
      'This site — a minimal personal hub for projects, anime tracking, notes, and Discord.',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind'],
    githubUrl: 'https://github.com',
    liveUrl: '/',
    featured: true,
    coverImage:
      'https://images.unsplash.com/photo-1477346611705-65d1883cee1e?w=1200&q=80',
  },
  {
    id: '2',
    title: 'Pixel Atlas',
    description:
      'A lightweight map editor for 2D tile-based games with undo history and JSON export.',
    tech: ['TypeScript', 'Canvas', 'Vite'],
    githubUrl: 'https://github.com',
    featured: true,
    coverImage:
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80',
  },
  {
    id: '3',
    title: 'Lumen Notes',
    description:
      'Offline-first markdown notebook with local encryption and keyboard-first navigation.',
    tech: ['React', 'IndexedDB', 'WebCrypto'],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    featured: true,
    coverImage:
      'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=80',
  },
  {
    id: '4',
    title: 'Waveform Kit',
    description:
      'CLI + library for generating waveform previews from audio files.',
    tech: ['Node.js', 'FFmpeg', 'Rust'],
    githubUrl: 'https://github.com',
  },
  {
    id: '5',
    title: 'Quiet Board',
    description:
      'A distraction-free kanban for solo projects — no accounts, data stays in the browser.',
    tech: ['Svelte', 'Tailwind'],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    coverImage:
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80',
  },
  {
    id: '6',
    title: 'Harbor API',
    description:
      'Small typed REST starter with auth, rate limits, and OpenAPI docs out of the box.',
    tech: ['Go', 'PostgreSQL', 'Docker'],
    githubUrl: 'https://github.com',
  },
]
