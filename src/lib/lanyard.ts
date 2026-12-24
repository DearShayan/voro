import type { DiscordStatus } from '../types'

export interface LanyardUser {
  id: string
  username: string
  discriminator: string
  global_name: string | null
  display_name: string | null
  avatar: string | null
  avatar_decoration_data?: { asset: string } | null
  primary_guild?: {
    tag: string | null
    identity_enabled: boolean | null
  } | null
}

export interface LanyardEmoji {
  name: string
  id?: string
  animated?: boolean
}

export interface LanyardActivity {
  type: number
  name: string
  state?: string
  details?: string
  application_id?: string
  emoji?: LanyardEmoji
  assets?: {
    large_image?: string
    large_text?: string
  }
  timestamps?: {
    start?: number
    end?: number
  }
}

export interface LanyardSpotify {
  song: string
  artist: string
  album: string
  album_art_url: string
  timestamps: { start: number; end: number }
}

export interface LanyardPresence {
  discord_user: LanyardUser
  discord_status: DiscordStatus
  activities: LanyardActivity[]
  listening_to_spotify: boolean
  spotify: LanyardSpotify | null
}

interface LanyardResponse {
  success: boolean
  data: LanyardPresence
}

export async function fetchLanyard(userId: string): Promise<LanyardPresence> {
  const response = await fetch(`https://api.lanyard.rest/v1/users/${userId}`)
  if (!response.ok) throw new Error('Lanyard request failed')
  const body = (await response.json()) as LanyardResponse
  if (!body.success) throw new Error('Lanyard request failed')
  return body.data
}

export function discordAvatarUrl(user: LanyardUser): string {
  if (user.avatar) {
    const ext = user.avatar.startsWith('a_') ? 'gif' : 'png'
    return `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.${ext}?size=128`
  }
  const index = Number((BigInt(user.id) >> 22n) % 6n)
  return `https://cdn.discordapp.com/embed/avatars/${index}.png`
}

export function decorationUrl(user: LanyardUser): string | null {
  const asset = user.avatar_decoration_data?.asset
  if (!asset) return null
  return `https://cdn.discordapp.com/avatar-decoration-presets/${asset}.png`
}

export function clanTag(user: LanyardUser): string | null {
  const guild = user.primary_guild
  if (!guild?.identity_enabled || !guild.tag) return null
  return guild.tag
}

export function activityArt(activity: LanyardActivity): string | null {
  const key = activity.assets?.large_image
  if (!key) return null
  if (key.startsWith('spotify:')) {
    return `https://i.scdn.co/image/${key.slice('spotify:'.length)}`
  }
  const external = key.match(/^mp:external\/[^/]+\/(https?)\/(.+)$/)
  if (external) return `${external[1]}://${external[2]}`
  if (activity.application_id) {
    return `https://cdn.discordapp.com/app-assets/${activity.application_id}/${key}.png`
  }
  return null
}

const activityLabels: Record<number, string> = {
  0: 'Playing',
  1: 'Streaming',
  2: 'Listening',
  3: 'Watching',
  5: 'Competing',
}

export function activityLabel(type: number): string {
  return activityLabels[type] ?? 'Activity'
}

export interface DcdnBadge {
  id: string
  description: string
  icon: string
}

export interface DcdnConnection {
  type: string
  id: string
  name: string
  verified?: boolean
}

export interface DcdnProfile {
  user?: {
    id: string
    username: string
    global_name: string | null
    banner: string | null
    bio?: string | null
    avatar_decoration_data?: { asset: string } | null
    primary_guild?: {
      identity_guild_id?: string | null
      badge?: string | null
      tag?: string | null
    } | null
  }
  user_profile?: {
    bio?: string | null
  }
  badges?: DcdnBadge[]
  bages?: DcdnBadge[]
  connected_accounts?: DcdnConnection[]
}

export async function fetchDcdnProfile(userId: string): Promise<DcdnProfile> {
  const response = await fetch(`https://dcdn.dstn.to/profile/${userId}?t=${Date.now()}`)
  if (!response.ok) throw new Error('DCDN profile request failed')
  return (await response.json()) as DcdnProfile
}

export function discordBannerUrl(userId: string, banner: string | null | undefined): string | null {
  if (!banner) return null
  const ext = banner.startsWith('a_') ? 'gif' : 'webp'
  return `https://cdn.discordapp.com/banners/${userId}/${banner}.${ext}?size=1024`
}

export function discordBadgeUrl(icon: string): string {
  return `https://cdn.discordapp.com/badge-icons/${icon}.png`
}

export function clanBadgeUrl(
  guildId: string | null | undefined,
  badge: string | null | undefined,
): string | null {
  if (!guildId || !badge) return null
  const ext = badge.startsWith('a_') ? 'gif' : 'png'
  return `https://cdn.discordapp.com/clan-badges/${guildId}/${badge}.${ext}?size=64`
}
