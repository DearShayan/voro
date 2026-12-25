import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { malProfile, malProfileFallback } from '../../data/mal'
import {
  loadMalSync,
  malRefreshIntervalMs,
  readMalSyncCache,
  writeMalSyncCache,
} from '../../lib/malProfile'
import type { MalAnimelistItem, MalListStatus, MalSyncPayload } from '../../types/malAnimelist'
import type { MalProfileData } from '../../types/malProfile'
import { buttonClasses } from '../ui/Button'

const STATUS_LABEL: Record<MalListStatus, string> = {
  watching: 'Watching',
  completed: 'Completed',
  on_hold: 'On hold',
  dropped: 'Dropped',
  plan_to_watch: 'Plan to watch',
}

const initialSync: MalSyncPayload = {
  profile: malProfileFallback,
  animelist: [],
  syncedAt: new Date().toISOString(),
  source: 'mal-scrape',
}

export function MalProfile() {
  const [cachedSync] = useState(readMalSyncCache)
  const [sync, setSync] = useState<MalSyncPayload>(cachedSync ?? initialSync)
  const [usedFallback, setUsedFallback] = useState(cachedSync === null)
  const syncInProgress = useRef(false)

  const pull = useCallback(async () => {
    if (syncInProgress.current) return
    syncInProgress.current = true
    try {
      const { data, source } = await loadMalSync()
      if (source === 'live') {
        writeMalSyncCache(data)
        setSync(data)
        setUsedFallback(false)
      }
    } finally {
      syncInProgress.current = false
    }
  }, [])

  useEffect(() => {
    void pull()

    const interval = window.setInterval(() => {
      void pull()
    }, malRefreshIntervalMs)

    const onVisible = () => {
      if (document.visibilityState === 'visible') void pull()
    }
    document.addEventListener('visibilitychange', onVisible)

    return () => {
      window.clearInterval(interval)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [pull])

  const { profile, animelist } = sync
  const { anime } = profile

  return (
    <div className="mx-auto max-w-4xl space-y-10">
      <motion.article
        className="overflow-hidden rounded-xl border border-line bg-surface dark:border-line-dark dark:bg-surface-dark"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <div className="h-2 bg-accent" aria-hidden="true" />
        <div className="flex flex-col items-center gap-6 p-8 text-center sm:p-10">
          <ProfileAvatar profile={profile} />
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">MyAnimeList</p>
            <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink dark:text-ink-inverse">
              {profile.username}
            </h1>
            {profile.joinDate && (
              <p className="mt-2 text-sm text-ink-muted dark:text-ink-faint">
                Member since {profile.joinDate}
              </p>
            )}
            {profile.lastOnline && (
              <p className="mt-1 text-xs text-ink-faint">Last online: {profile.lastOnline}</p>
            )}
          </div>
          <a
            href={malProfile.url}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClasses('primary', 'md')}
          >
            Open on MyAnimeList
          </a>
          <SyncMeta
            syncedAt={sync.syncedAt}
            source={sync.source}
            usedFallback={usedFallback}
            count={animelist.length}
          />
        </div>

        <dl className="grid grid-cols-2 gap-px border-t border-line bg-line dark:border-line-dark dark:bg-line-dark sm:grid-cols-4">
          <Stat label="Anime" value={String(anime.totalEntries)} />
          <Stat label="Episodes" value={anime.episodesWatched.toLocaleString()} />
          <Stat label="Days watched" value={anime.daysWatched.toFixed(1)} />
          <Stat label="Mean score" value={anime.meanScore > 0 ? anime.meanScore.toFixed(2) : '—'} />
        </dl>

        <div className="grid grid-cols-2 gap-px border-t border-line bg-line dark:border-line-dark dark:bg-line-dark sm:grid-cols-5">
          <Stat label="Watching" value={String(anime.watching)} />
          <Stat label="Completed" value={String(anime.completed)} />
          <Stat label="On hold" value={String(anime.onHold)} />
          <Stat label="Dropped" value={String(anime.dropped)} />
          <Stat label="Plan to watch" value={String(anime.planToWatch)} />
        </div>
      </motion.article>

      {animelist.length > 0 && (
        <section>
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">Live list</p>
              <h2 className="font-display text-2xl font-medium tracking-tight text-ink dark:text-ink-inverse">
                Your anime list
              </h2>
              <p className="mt-1 text-sm text-ink-muted dark:text-ink-faint">
                Syncs automatically from MyAnimeList every few minutes.
              </p>
            </div>
          </div>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:gap-5">
            {animelist.map((entry, index) => (
              <li key={entry.malId}>
                <AnimeListCard entry={entry} index={index} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}

function ProfileAvatar({ profile }: { profile: MalProfileData }) {
  if (profile.avatarUrl) {
    return (
      <img
        src={profile.avatarUrl}
        alt=""
        width={112}
        height={112}
        className="h-28 w-28 rounded-full border border-line object-cover dark:border-line-dark"
      />
    )
  }
  return (
    <div
      className="flex h-28 w-28 items-center justify-center rounded-full border border-line bg-surface-muted font-display text-3xl font-semibold text-accent dark:border-line-dark dark:bg-surface-dark-muted"
      aria-hidden="true"
    >
      {profile.username.slice(0, 1).toUpperCase()}
    </div>
  )
}

function SyncMeta({
  syncedAt,
  source,
  usedFallback,
  count,
}: {
  syncedAt: string
  source: MalSyncPayload['source']
  usedFallback: boolean
  count: number
}) {
  const time = new Date(syncedAt).toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
  return (
    <p className="max-w-md text-xs leading-relaxed text-ink-faint">
      {usedFallback ? (
        <>Live sync unavailable — showing cached stats. Keep the dev server running for auto-sync.</>
      ) : (
        <>
          Synced {time} · {count} titles · via {source === 'mal-api' ? 'MAL API' : 'MAL list'}
        </>
      )}
    </p>
  )
}

function AnimeListCard({ entry, index }: { entry: MalAnimelistItem; index: number }) {
  return (
    <motion.a
      href={entry.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.02, 0.4) }}
    >
      <div className="aspect-[2/3] overflow-hidden rounded-md border border-line bg-surface-muted dark:border-line-dark dark:bg-surface-dark-muted">
        {entry.imageUrl ? (
          <img
            src={entry.imageUrl}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full items-center justify-center p-3 text-center text-xs text-ink-faint">
            {entry.title}
          </div>
        )}
      </div>
      <p className="mt-2 line-clamp-2 text-sm font-medium leading-snug text-ink dark:text-ink-inverse">
        {entry.titleEnglish || entry.title}
      </p>
      <p className="mt-1 text-xs text-ink-muted dark:text-ink-faint">
        {STATUS_LABEL[entry.status]}
        {entry.score > 0 ? ` · ★ ${entry.score}` : ''}
        {entry.totalEpisodes != null && entry.totalEpisodes > 0
          ? ` · ${entry.episodesWatched}/${entry.totalEpisodes} ep`
          : ''}
      </p>
    </motion.a>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-surface px-4 py-4 dark:bg-surface-dark sm:px-5">
      <dt className="text-[11px] font-medium uppercase tracking-wider text-ink-faint">{label}</dt>
      <dd className="mt-1 font-display text-lg font-semibold tabular-nums text-ink dark:text-ink-inverse">
        {value}
      </dd>
    </div>
  )
}