import { useEffect, useState } from 'react'
import { Card } from '../ui/Card'
import { Skeleton } from '../ui/Skeleton'
import type { DiscordProfile, DiscordStatus } from '../../types'
import {
  activityArt,
  activityLabel,
  clanBadgeUrl,
  clanTag,
  decorationUrl,
  discordAvatarUrl,
  discordBadgeUrl,
  discordBannerUrl,
  type DcdnConnection,
  type DcdnProfile,
  type LanyardActivity,
  type LanyardPresence,
} from '../../lib/lanyard'
import { cn } from '../../lib/cn'
import { DiscordMarkdown } from '../../lib/discordMarkdown'

const CONNECTIONS_PREVIEW = 4

const statusMeta: Record<DiscordStatus, { label: string; className: string }> = {
  online: { label: 'Online', className: 'bg-emerald-500' },
  idle: { label: 'Idle', className: 'bg-amber-400' },
  dnd: { label: 'Do Not Disturb', className: 'bg-red-500' },
  offline: { label: 'Offline', className: 'bg-zinc-400' },
}

interface DiscordCardProps {
  profile: DiscordProfile
  presence: LanyardPresence | null
  dcdnProfile?: DcdnProfile | null
}

export function DiscordCard({ profile, presence, dcdnProfile }: DiscordCardProps) {
  const [showAllConnections, setShowAllConnections] = useState(false)
  const user = presence?.discord_user
  const dcdnUser = dcdnProfile?.user
  const rawStatus = presence?.discord_status ?? profile.status
  const status = statusMeta[rawStatus] ?? statusMeta.offline
  const displayName =
    user?.global_name ||
    user?.display_name ||
    dcdnUser?.global_name ||
    profile.displayName
  const username = user?.username ?? dcdnUser?.username ?? profile.username
  const avatarUrl = user ? discordAvatarUrl(user) : profile.avatarUrl
  const decoration = user
    ? decorationUrl(user)
    : dcdnUser?.avatar_decoration_data?.asset
      ? `https://cdn.discordapp.com/avatar-decoration-presets/${dcdnUser.avatar_decoration_data.asset}.png`
      : null
  const tag = (user ? clanTag(user) : null) ?? dcdnUser?.primary_guild?.tag ?? null
  const tagIcon = clanBadgeUrl(
    dcdnUser?.primary_guild?.identity_guild_id,
    dcdnUser?.primary_guild?.badge,
  )
  const bannerUrl = dcdnUser
    ? discordBannerUrl(dcdnUser.id, dcdnUser.banner)
    : null
  const badges = dcdnProfile?.badges ?? dcdnProfile?.bages ?? []
  const connections = dcdnProfile?.connected_accounts ?? []
  const hiddenConnectionCount = Math.max(0, connections.length - CONNECTIONS_PREVIEW)
  const visibleConnections = showAllConnections
    ? connections
    : connections.slice(0, CONNECTIONS_PREVIEW)
  const rawBio = dcdnUser?.bio || dcdnProfile?.user_profile?.bio || ''
  const cleanBio = rawBio.replace(/https:\/\/haunt\.gg\/shayan/gi, '').trim()
  const bio = cleanBio || profile.bio
  const custom = presence?.activities.find((activity) => activity.type === 4) ?? null
  const live = presence ? currentActivity(presence) : null

  return (
    <Card className="mx-auto max-w-md overflow-hidden" padding={false}>
      {bannerUrl ? (
        <div
          className="h-28 bg-surface-muted bg-cover bg-center dark:bg-surface-dark-muted"
          style={{ backgroundImage: `url(${bannerUrl})` }}
        />
      ) : (
        <div className="h-20 bg-gradient-to-br from-accent/80 to-accent-muted dark:from-accent/60 dark:to-accent-dark-muted" />
      )}
      <div className="relative px-5 pb-6 pt-0">
        <div className="relative -mt-10 mb-4 inline-block">
          <img
            src={avatarUrl}
            alt=""
            className="h-20 w-20 rounded-full border-4 border-surface-raised bg-surface-muted object-cover dark:border-surface-dark-raised dark:bg-surface-dark-muted"
          />
          {decoration && (
            <img
              src={decoration}
              alt=""
              className="pointer-events-none absolute left-1/2 top-1/2 h-[7.5rem] w-[7.5rem] max-w-none -translate-x-1/2 -translate-y-1/2"
            />
          )}
          <span
            className={cn(
              'absolute bottom-1 right-1 h-4 w-4 rounded-full border-2 border-surface-raised dark:border-surface-dark-raised',
              status.className,
            )}
            title={status.label}
            aria-label={status.label}
          />
        </div>

        <div className="mb-4">
          <h2 className="flex flex-wrap items-center gap-2 font-display text-xl font-semibold text-ink dark:text-ink-inverse">
            {displayName}
            {tag && (
              <span className="inline-flex items-center gap-1 rounded-sm bg-surface-muted px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-ink-muted dark:bg-surface-dark-muted dark:text-ink-faint">
                {tagIcon && <img src={tagIcon} alt="" className="h-3.5 w-3.5 object-contain" />}
                {tag}
              </span>
            )}
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm text-ink-muted dark:text-ink-faint">
              @{username}
              <span className="mx-2 text-line-strong dark:text-line-dark-strong">·</span>
              {status.label}
            </p>
            {badges.length > 0 && (
              <div className="flex items-center gap-1">
                {badges.map((badge) => (
                  <img
                    key={badge.id}
                    src={discordBadgeUrl(badge.icon)}
                    alt={badge.description}
                    title={badge.description}
                    className="h-4 w-4 object-contain"
                  />
                ))}
              </div>
            )}
          </div>
          {custom && <CustomStatus activity={custom} />}
        </div>

        {live && (
          <div className="mb-4 flex items-center gap-3 rounded-md border border-line bg-surface-muted/60 p-3 dark:border-line-dark dark:bg-surface-dark-muted/60">
            {live.image && (
              <img src={live.image} alt="" className="h-12 w-12 rounded-sm object-cover" />
            )}
            <div className="min-w-0">
              <p className="text-[11px] font-medium uppercase tracking-wide text-ink-faint">
                {live.label}
              </p>
              <p className="truncate text-sm font-medium text-ink dark:text-ink-inverse">
                {live.title}
              </p>
              {live.subtitle && (
                <p className="truncate text-xs text-ink-muted dark:text-ink-faint">{live.subtitle}</p>
              )}
              {live.startedAt != null && (
                <p className="text-xs text-ink-faint">
                  <Elapsed start={live.startedAt} />
                </p>
              )}
            </div>
          </div>
        )}

        <div className="mb-5 rounded-md border border-line bg-surface-muted/60 p-3 dark:border-line-dark dark:bg-surface-dark-muted/60">
          <p className="mb-1 text-xs font-medium uppercase tracking-wide text-ink-faint">
            About me
          </p>
          <p className="whitespace-pre-line text-sm leading-relaxed text-ink-muted dark:text-ink-faint">
            <DiscordMarkdown text={bio} />
          </p>
        </div>

        {connections.length > 0 && (
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-ink-faint">
              Connections
            </p>
            <ul className="grid grid-cols-2 gap-2">
              {visibleConnections.map((connection) => {
                const href = connectionUrl(connection)
                const iconUrl = connectionIconUrl(connection.type)
                const label = `${connectionLabel(connection.type)}: ${connection.name}`
                const content = (
                  <span className="flex min-w-0 items-center gap-2">
                    {iconUrl ? (
                      <img
                        src={iconUrl}
                        alt=""
                        className="h-4 w-4 shrink-0 brightness-0 invert"
                      />
                    ) : (
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-ink-faint text-[10px] font-bold text-surface dark:bg-ink-muted">
                        {connectionLabel(connection.type).charAt(0).toUpperCase()}
                      </span>
                    )}
                    <span className="min-w-0 truncate text-xs font-semibold text-ink dark:text-ink-inverse">
                      {connection.name}
                    </span>
                    {connection.verified && <VerifiedIcon />}
                    {href && <ExternalLinkIcon />}
                  </span>
                )
                const className = cn(
                  'block min-w-0 rounded-lg border border-line bg-surface-muted/60 px-2.5 py-3',
                  'text-ink-muted transition-colors duration-theme dark:border-line-dark dark:bg-surface-dark-muted/60 dark:text-ink-faint',
                  href && 'hover:border-line-strong dark:hover:border-line-dark-strong',
                )

                return (
                  <li key={`${connection.type}-${connection.id}`}>
                    {href ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className={className}
                        aria-label={label}
                        title={label}
                      >
                        {content}
                      </a>
                    ) : (
                      <span className={className} title={label}>
                        {content}
                      </span>
                    )}
                  </li>
                )
              })}
            </ul>
            {hiddenConnectionCount > 0 && (
              <button
                type="button"
                className="mt-2 w-full rounded-lg border border-line bg-surface-muted/40 px-3 py-2 text-xs font-medium text-ink-muted transition-colors hover:border-line-strong hover:text-ink dark:border-line-dark dark:bg-surface-dark-muted/40 dark:text-ink-faint dark:hover:border-line-dark-strong dark:hover:text-ink-inverse"
                onClick={() => setShowAllConnections((open) => !open)}
                aria-expanded={showAllConnections}
              >
                {showAllConnections
                  ? 'Show less'
                  : `Show more (${hiddenConnectionCount})`}
              </button>
            )}
          </div>
        )}
      </div>
    </Card>
  )
}

function connectionLabel(type: string): string {
  const labels: Record<string, string> = {
    crunchyroll: 'Crunchyroll',
    epicgames: 'Epic Games',
    github: 'GitHub',
    reddit: 'Reddit',
    roblox: 'Roblox',
    spotify: 'Spotify',
    steam: 'Steam',
    tiktok: 'TikTok',
    twitch: 'Twitch',
    twitter: 'X',
  }
  return labels[type] ?? type
}

function connectionUrl(connection: DcdnConnection): string | null {
  const name = encodeURIComponent(connection.name)
  const id = encodeURIComponent(connection.id)

  switch (connection.type) {
    case 'crunchyroll':
      return `https://www.crunchyroll.com/user/${id}`
    case 'epicgames':
      return `https://store.epicgames.com/u/${name}`
    case 'github':
      return `https://github.com/${name}`
    case 'reddit':
      return `https://www.reddit.com/user/${name}`
    case 'roblox':
      return `https://www.roblox.com/users/${id}/profile`
    case 'spotify':
      return `https://open.spotify.com/user/${id}`
    case 'steam':
      return `https://steamcommunity.com/profiles/${id}`
    case 'tiktok':
      return `https://www.tiktok.com/@${name.replace(/^%40/, '')}`
    case 'twitch':
      return `https://www.twitch.tv/${name}`
    case 'twitter':
      return `https://x.com/${name}`
    default:
      return null
  }
}

function connectionIconUrl(type: string): string | null {
  const icons: Record<string, string> = {
    crunchyroll: 'crunchyroll',
    epicgames: 'epicgames',
    github: 'github',
    reddit: 'reddit',
    roblox: 'roblox',
    spotify: 'spotify',
    steam: 'steam',
    tiktok: 'tiktok',
    twitch: 'twitch',
    twitter: 'x',
  }
  const icon = icons[type]
  return icon
    ? `https://cdn.jsdelivr.net/npm/simple-icons@v15/icons/${icon}.svg`
    : null
}

function VerifiedIcon() {
  return (
    <svg
      className="h-3.5 w-3.5 shrink-0 text-zinc-500"
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-label="Verified"
      role="img"
    >
      <path d="M8 0.75 9.8 2l2.2-.05.7 2.1 1.8 1.25-.7 2.1.7 2.1-1.8 1.25-.7 2.1-2.2-.05L8 14.1l-1.8-1.25-2.2.05-.7-2.1L1.5 9.55l.7-2.1-.7-2.1L3.3 4.1 4 2l2.2.05L8 .75Zm-1 9.1 4-4-.9-.9L7 8.05 5.9 7l-.9.9L7 9.95Z" />
    </svg>
  )
}

function ExternalLinkIcon() {
  return (
    <svg
      className="ml-auto h-3.5 w-3.5 shrink-0 text-ink-faint"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M9 2h5v5M14 2 7 9M12 9v4a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h4"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.4"
      />
    </svg>
  )
}

export function DiscordCardSkeleton() {
  return (
    <Card className="mx-auto max-w-md overflow-hidden" padding={false}>
      <Skeleton className="h-20 rounded-none" />
      <div className="px-5 pb-6">
        <Skeleton className="-mt-10 mb-4 h-20 w-20 rounded-full" />
        <Skeleton className="mb-2 h-6 w-40" />
        <Skeleton className="mb-5 h-4 w-52" />
        <Skeleton className="mb-5 h-20 w-full" />
        <Skeleton className="h-11 w-full" />
      </div>
    </Card>
  )
}

function CustomStatus({ activity }: { activity: LanyardActivity }) {
  const emoji = activity.emoji
  const text = activity.state?.trim()
  if (!emoji && !text) return null

  return (
    <p className="mt-2 flex items-center gap-1.5 text-sm text-ink-muted dark:text-ink-faint">
      {emoji?.id ? (
        <img
          src={`https://cdn.discordapp.com/emojis/${emoji.id}.${emoji.animated ? 'gif' : 'png'}`}
          alt=""
          className="h-4 w-4"
        />
      ) : (
        emoji?.name && <span aria-hidden="true">{emoji.name}</span>
      )}
      {text && <DiscordMarkdown text={text} />}
    </p>
  )
}

function currentActivity(presence: LanyardPresence): {
  label: string
  title: string
  subtitle?: string
  image?: string
  startedAt?: number
} | null {
  if (presence.listening_to_spotify && presence.spotify) {
    const { spotify } = presence
    return {
      label: 'Listening to Spotify',
      title: spotify.song,
      subtitle: `${spotify.artist} — ${spotify.album}`,
      image: spotify.album_art_url,
      startedAt: spotify.timestamps.start,
    }
  }

  const activity = presence.activities.find((item) => item.type !== 4)
  if (!activity) return null

  return {
    label: activityLabel(activity.type),
    title: activity.details || activity.name,
    subtitle: activity.details ? activity.state || activity.name : activity.state,
    image: activityArt(activity) ?? undefined,
    startedAt: activity.timestamps?.start,
  }
}

function Elapsed({ start }: { start: number }) {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const total = Math.max(0, Math.floor((now - start) / 1000))
  const hours = Math.floor(total / 3600)
  const minutes = Math.floor((total % 3600) / 60)
  const seconds = total % 60
  const pad = (value: number) => String(value).padStart(2, '0')

  return <span>{hours > 0 ? `${hours}:${pad(minutes)}:${pad(seconds)}` : `${minutes}:${pad(seconds)}`}</span>
}
