export interface Project {
  id: string
  title: string
  description: string
  tech: string[]
  year?: number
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

export type SocialIcon = 'github' | 'twitter' | 'discord' | 'email' | 'linkedin'

export interface SocialLink {
  label: string
  href: string
  /** Simple icon key used by the footer / home */
  icon: SocialIcon
}

export type Theme = 'light' | 'dark'

export type { GameEntry, GameStatus, GamePlatform } from './game'