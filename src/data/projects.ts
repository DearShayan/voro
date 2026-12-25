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
  },
  {
    id: '2',
    title: 'E-Commerce Site',
    description:
      'A storefront with product catalog, cart, and checkout flow built with ASP.NET MVC.',
    tech: ['.NET MVC', 'C#', 'SQL Server', 'Bootstrap'],
    year: 2024,
  },
  {
    id: '3',
    title: 'Clearcast',
    description:
      'A clean weather dashboard with live forecasts, hourly trends, and location search.',
    tech: ['.NET MVC', 'C#', 'REST API', 'Bootstrap'],
    year: 2024,
  },
]