import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { malProfile, malProfileFallback } from '../../data/mal'
import { loadMalProfile } from '../../lib/malProfile'
import type { MalProfileData } from '../../types/malProfile'
import { buttonClasses } from '../ui/Button'

export function MalProfile() {
  const [profile, setProfile] = useState<MalProfileData>(malProfileFallback)
  const [usedFallback, setUsedFallback] = useState(true)

  useEffect(() => {
    let cancelled = false

    void loadMalProfile().then(({ profile: data, source }) => {
      if (cancelled) return
      setProfile(data)
      setUsedFallback(source === 'fallback')
    })

    return () => {
      cancelled = true
    }
  }, [])

  const { anime } = profile

  return (
    <motion.article
      className="mx-auto max-w-2xl overflow-hidden rounded-xl border border-line bg-surface dark:border-line-dark dark:bg-surface-dark"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      <div className="h-2 bg-accent" aria-hidden="true" />
      <div className="flex flex-col items-center gap-6 p-8 text-center sm:p-10">
        {profile.avatarUrl ? (
          <img
            src={profile.avatarUrl}
            alt=""
            width={112}
            height={112}
            className="h-28 w-28 rounded-full border border-line object-cover dark:border-line-dark"
          />
        ) : (
          <div
            className="flex h-28 w-28 items-center justify-center rounded-full border border-line bg-surface-muted font-display text-3xl font-semibold text-accent dark:border-line-dark dark:bg-surface-dark-muted"
            aria-hidden="true"
          >
            {profile.username.slice(0, 1).toUpperCase()}
          </div>
        )}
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
          className={buttonClasses('primary', 'lg')}
        >
          Open full profile on MyAnimeList
        </a>
        {usedFallback && (
          <p className="text-xs text-ink-faint">
            Live sync unavailable — showing last saved stats. Open MAL for the latest.
          </p>
        )}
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
