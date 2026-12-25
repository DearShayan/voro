import type { Project } from '../types'

/** Personal projects — add new ones here. */
export const projects: Project[] = [
  {
    id: '1',
    title: 'Portfolio',
    description:
      'This site — a minimal personal hub for projects, anime, games, and Discord.',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind'],
    year: 2025,
    githubUrl: 'https://github.com/DearShayan/voro',
    liveUrl: '/',
    featured: true,
    coverImage:
      'https://images.unsplash.com/photo-1477346611705-65d1883cee1e?w=1200&q=80',
  },
  {
    id: '2',
    title: 'E-Commerce Site',
    description:
      'A storefront with product catalog, cart, and checkout flow built with ASP.NET MVC.',
    tech: ['.NET MVC', 'C#', 'SQL Server', 'Bootstrap'],
    year: 2024,
    githubUrl: 'https://github.com',
    featured: true,
    coverImage:
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80',
  },
  {
    id: '3',
    title: 'Clearcast',
    description:
      'A clean weather dashboard with live forecasts, hourly trends, and location search.',
    tech: ['.NET MVC', 'C#', 'REST API', 'Bootstrap'],
    year: 2024,
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    featured: true,
    coverImage:
      'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=80',
  },
]
