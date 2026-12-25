/** Simple Icons slug + card header gradient keyed by primary stack name. */
const TECH_META: Record<string, { icon?: string; gradient: string }> = {
  React: { icon: 'react', gradient: 'from-sky-500 to-cyan-600' },
  TypeScript: { icon: 'typescript', gradient: 'from-sky-600 to-blue-700' },
  Vite: { icon: 'vite', gradient: 'from-violet-500 to-purple-600' },
  Tailwind: { icon: 'tailwindcss', gradient: 'from-teal-500 to-cyan-600' },
  Canvas: { gradient: 'from-indigo-500 to-violet-600' },
  'Node.js': { icon: 'nodedotjs', gradient: 'from-emerald-500 to-teal-600' },
  Rust: { icon: 'rust', gradient: 'from-orange-600 to-amber-700' },
  Svelte: { icon: 'svelte', gradient: 'from-rose-500 to-orange-600' },
  Go: { icon: 'go', gradient: 'from-cyan-500 to-sky-600' },
  PostgreSQL: { icon: 'postgresql', gradient: 'from-slate-600 to-blue-800' },
  Docker: { icon: 'docker', gradient: 'from-blue-500 to-indigo-600' },
  IndexedDB: { gradient: 'from-amber-500 to-orange-600' },
  WebCrypto: { gradient: 'from-slate-500 to-zinc-700' },
  FFmpeg: { gradient: 'from-red-500 to-rose-700' },
  'REST API': { gradient: 'from-violet-500 to-indigo-600' },
  Java: { icon: 'openjdk', gradient: 'from-orange-500 to-red-600' },
  PHP: { icon: 'php', gradient: 'from-indigo-600 to-violet-700' },
  Flutter: { icon: 'flutter', gradient: 'from-sky-400 to-blue-600' },
  '.NET MVC': { icon: 'dotnet', gradient: 'from-violet-600 via-purple-700 to-indigo-800' },
  'C#': { icon: 'csharp', gradient: 'from-violet-600 to-purple-800' },
  'SQL Server': { icon: 'microsoftsqlserver', gradient: 'from-slate-600 to-red-800' },
  Bootstrap: { icon: 'bootstrap', gradient: 'from-indigo-600 to-purple-700' },
}

const DEFAULT = { gradient: 'from-accent/90 to-teal-700' }

export function getProjectTechVisual(tech: string[]) {
  const primary = tech[0] ?? 'Project'
  const meta = TECH_META[primary] ?? DEFAULT
  const iconSlug = meta.icon
  const iconUrl = iconSlug
    ? `https://cdn.jsdelivr.net/npm/simple-icons@v15/icons/${iconSlug}.svg`
    : undefined

  return {
    primary,
    gradient: meta.gradient,
    iconUrl,
    initial: primary.slice(0, 1).toUpperCase(),
  }
}