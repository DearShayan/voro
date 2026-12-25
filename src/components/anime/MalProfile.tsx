import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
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
import { cn } from '../../lib/cn'

const PAGE_SIZE = 15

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
  const [syncing, setSyncing] = useState(false)
  const syncInProgress = useRef(false)
  const mismatchRetries = useRef(0)

  const pull = useCallback(async () => {
    if (syncInProgress.current) return
    syncInProgress.current = true
    setSyncing(true)
    try {
      const { data, source } = await loadMalSync()
      if (source === 'live') {
        writeMalSyncCache(data)
        setSync(data)
        setUsedFallback(false)

        const total = data.profile.anime.totalEntries
        const listed = data.animelist.length
        if (total > listed && mismatchRetries.current < 4) {
          mismatchRetries.current += 1
          window.setTimeout(() => {
            void pull()
          }, 2_500)
        } else if (listed >= total) {
          mismatchRetries.current = 0
        }
      } else if (cachedSync) {
        setUsedFallback(true)
      }
    } finally {
      syncInProgress.current = false
      setSyncing(false)
    }
  }, [cachedSync])

  useEffect(() => {
    mismatchRetries.current = 0
    void pull()

    const interval = window.setInterval(() => {
      void pull()
    }, malRefreshIntervalMs)

    const onVisible = () => {
      if (document.visibilityState === 'visible') {
        mismatchRetries.current = 0
        void pull()
      }
    }
    const onFocus = () => {
      mismatchRetries.current = 0
      void pull()
    }
    document.addEventListener('visibilitychange', onVisible)
    window.addEventListener('focus', onFocus)

    return () => {
      window.clearInterval(interval)
      document.removeEventListener('visibilitychange', onVisible)
      window.removeEventListener('focus', onFocus)
    }
  }, [pull])

  const { profile, animelist } = sync
  const { anime } = profile
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)

  const filteredList = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return animelist
    return animelist.filter((entry) => {
      const en = entry.titleEnglish?.toLowerCase() ?? ''
      return entry.title.toLowerCase().includes(q) || en.includes(q)
    })
  }, [animelist, search])

  const totalPages = Math.max(1, Math.ceil(filteredList.length / PAGE_SIZE))

  useEffect(() => {
    setPage(1)
  }, [search])

  useEffect(() => {
    setPage((current) => Math.min(Math.max(1, current), totalPages))
  }, [totalPages])

  const currentPage = Math.min(page, totalPages)
  const pageStart = (currentPage - 1) * PAGE_SIZE
  const visibleList = filteredList.slice(pageStart, pageStart + PAGE_SIZE)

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
            syncing={syncing}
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
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">Live list</p>
              <h2 className="font-display text-2xl font-medium tracking-tight text-ink dark:text-ink-inverse">
                Your anime list
              </h2>
              <p className="mt-1 text-sm text-ink-muted dark:text-ink-faint">
                Auto-syncs from MyAnimeList about every 12 seconds while this tab stays open.
              </p>
            </div>
            <label className="w-full sm:max-w-xs">
              <span className="sr-only">Search anime</span>
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search titles…"
                className={cn(
                  'w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink',
                  'placeholder:text-ink-faint focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/40',
                  'dark:border-line-dark dark:bg-surface-dark dark:text-ink-inverse',
                )}
              />
            </label>
          </div>

          <p className="mb-4 text-xs text-ink-faint">
            {search.trim() ? (
              <>
                {filteredList.length} match{filteredList.length === 1 ? '' : 'es'}
                {filteredList.length > 0 && (
                  <>
                    {' '}
                    · page {currentPage} of {totalPages}
                  </>
                )}
              </>
            ) : (
              <>
                {animelist.length} titles · page {currentPage} of {totalPages}
              </>
            )}
          </p>

          {filteredList.length === 0 ? (
            <p className="rounded-lg border border-line bg-surface-muted/50 px-4 py-8 text-center text-sm text-ink-muted dark:border-line-dark dark:bg-surface-dark-muted/40 dark:text-ink-faint">
              No anime match &ldquo;{search.trim()}&rdquo;.
            </p>
          ) : (
            <>
              <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:gap-5">
                {visibleList.map((entry, index) => (
                  <li key={entry.malId}>
                    <AnimeListCard entry={entry} index={index} />
                  </li>
                ))}
              </ul>

              {totalPages > 1 && (
                <nav
                  className="mt-8 flex flex-wrap items-center justify-center gap-3"
                  aria-label="Anime list pagination"
                >
                  <button
                    type="button"
                    disabled={currentPage <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className={buttonClasses('secondary', 'sm')}
                  >
                    Previous
                  </button>
                  <span className="text-sm tabular-nums text-ink-muted dark:text-ink-faint">
                    Page {currentPage} of {totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={currentPage >= totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    className={buttonClasses('secondary', 'sm')}
                  >
                    Next
                  </button>
                </nav>
              )}
            </>
          )}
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
  syncing,
  count,
}: {
  syncedAt: string
  source: MalSyncPayload['source']
  usedFallback: boolean
  syncing: boolean
  count: number
}) {
  const time = new Date(syncedAt).toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
  return (
    <p className="max-w-md text-xs leading-relaxed text-ink-faint">
      {syncing ? (
        <>Syncing from MyAnimeList… first load can take up to a minute.</>
      ) : usedFallback ? (
        <>
          Live sync timed out — showing last saved data. Restart{' '}
          <code className="text-accent">npm run dev</code> and add <code className="text-accent">MAL_CLIENT_ID</code>{' '}
          in <code className="text-accent">.env</code> for faster sync.
        </>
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