/** Landing section anchors — shown in the top header */
export const sectionLinks = [
  { id: 'top', label: 'Intro' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'games', label: 'Games' },
  { id: 'contact', label: 'Contact' },
] as const

export type PageIcon = 'anime' | 'projects' | 'music' | 'discord' | 'home'

/** App pages — shown in the corner sidebar */
export const pageLinks = [
  { to: '/anime', label: 'Anime', icon: 'anime' as const },
  { to: '/projects', label: 'Projects', icon: 'projects' as const },
  { to: '/music', label: 'Music', icon: 'music' as const },
  { to: '/discord', label: 'Discord', icon: 'discord' as const },
]
