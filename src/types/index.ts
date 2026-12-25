export type AnimeStatus = 'watching' | 'completed' | 'planning'

export interface AnimeEntry {
  id: string
  title: string
  coverImage: string
  status: AnimeStatus
  /** Personal rating out of 10 */
  rating: number | null
  year?: number
  genres?: string[]
  /** Short personal note */
  blurb?: string
  favorite?: boolean
}

export interface Project {
  id: string
  title: string
  description: string
  tech: string[]
  year?: number
  githubUrl?: string
  liveUrl?: string
  coverImage?: string
  featured?: boolean
}

export type DiscordStatus = 'online' | 'idle' | 'dnd' | 'offline'

export interface DiscordProfile {
  username: string
  discriminator?: string
  displayName: string
  avatarUrl: string
  status: DiscordStatus
  bio: string
  serverInviteUrl: string
  serverName: string
}

export interface Note {
  slug: string
  title: string
  date: string
  tags: string[]
  excerpt: string
  /** Markdown body */
  content: string
}

export type SocialIcon = 'github' | 'twitter' | 'discord' | 'email' | 'linkedin'

export interface SocialLink {
  label: string
  href: string
  /** Simple icon key used by the footer / home */
  icon: SocialIcon
}

export type Theme = 'light' | 'dark'

export type { GameEntry, GameStatus, GamePlatform } from './game'
