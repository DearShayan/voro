import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { spotifyPlaylist } from '../../data/music'
import { formatDurationMs } from '../../lib/formatDuration'
import { loadMusicPlaylist } from '../../lib/musicPlaylist'
import type { MusicPlaylistPayload, MusicTrack } from '../../types/music'
import { cn } from '../../lib/cn'

const SPOTIFY_GREEN = '#1DB954'

export function MusicPlayer() {
  const [playlist, setPlaylist] = useState<MusicPlaylistPayload | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const [playing, setPlaying] = useState(true)

  useEffect(() => {
    let cancelled = false
    void loadMusicPlaylist()
      .then((data) => {
        if (!cancelled) {
          setPlaylist(data)
          setError(false)
        }
      })
      .catch(() => {
        if (!cancelled) setError(true)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  const tracks = playlist?.tracks ?? []
  const hasTrackList = tracks.length > 0
  const activeTrack = tracks[activeIndex] ?? tracks[0]

  const embedSrc = useMemo(() => {
    const theme = 'theme=0'
    const utm = 'utm_source=generator'
    if (activeTrack?.id && hasTrackList) {
      return `https://open.spotify.com/embed/track/${activeTrack.id}?${utm}&${theme}`
    }
    return `https://open.spotify.com/embed/playlist/${spotifyPlaylist.id}?${utm}&${theme}`
  }, [activeTrack?.id, hasTrackList])

  const coverUrl =
    activeTrack?.albumArtUrl ?? playlist?.imageUrl ?? null

  if (loading) {
    return <MusicPlayerSkeleton />
  }

  if (error || !playlist) {
    return (
      <div className="rounded-xl border border-line bg-[#121212] p-8 text-center text-sm text-white/70 dark:border-line-dark">
        Could not load playlist. Check the dev server and Spotify settings in <code className="text-[#1DB954]">.env</code>.
      </div>
    )
  }

  return (
    <section
      className={cn(
        'grid gap-4 lg:grid-cols-2 lg:gap-5',
        !hasTrackList && 'lg:grid-cols-1',
      )}
    >
      <motion.article
        className="rounded-xl border border-white/10 bg-[#121212] p-6 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.9)] sm:p-8"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <p className="font-mono text-xs tracking-wide text-[#1DB954]">// NOW PLAYING</p>

        <div className="mt-6 flex flex-col items-center text-center">
          <div className="relative mb-6 h-44 w-44 shrink-0 sm:h-52 sm:w-52">
            {coverUrl ? (
              <img
                src={coverUrl}
                alt=""
                className="h-full w-full rounded-full border-4 border-[#282828] object-cover shadow-lg"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center rounded-full border-4 border-[#282828] bg-[#282828] text-white/40">
                ♪
              </div>
            )}
            <span
              className="absolute inset-0 rounded-full ring-1 ring-white/10"
              aria-hidden="true"
            />
          </div>

          <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {activeTrack?.title ?? playlist.name}
          </h2>
          <p className="mt-1 text-lg text-white/90">
            {activeTrack?.artist ?? 'Spotify playlist'}
          </p>
          {activeTrack?.album && (
            <p className="mt-1 text-sm text-white/45">{activeTrack.album}</p>
          )}
        </div>

        <div className="mt-8">
          <div className="mb-2 flex justify-between font-mono text-xs text-white/40">
            <span>0:00</span>
            <span>
              {activeTrack?.durationMs
                ? formatDurationMs(activeTrack.durationMs)
                : '—'}
            </span>
          </div>
          <div className="h-1 overflow-hidden rounded-full bg-[#404040]">
            <div
              className="h-full w-[2%] rounded-full bg-[#1DB954]"
              style={{ boxShadow: `0 0 12px ${SPOTIFY_GREEN}` }}
            />
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            disabled={!hasTrackList || activeIndex <= 0}
            onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
            className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#404040] text-white transition hover:bg-[#4a4a4a] disabled:opacity-40"
            aria-label="Previous track"
          >
            <SkipIcon direction="prev" />
          </button>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-black shadow-lg transition hover:scale-105"
            aria-label={playing ? 'Pause' : 'Play'}
          >
            {playing ? <PauseIcon /> : <PlayIcon />}
          </button>
          <button
            type="button"
            disabled={!hasTrackList || activeIndex >= tracks.length - 1}
            onClick={() => setActiveIndex((i) => Math.min(tracks.length - 1, i + 1))}
            className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#404040] text-white transition hover:bg-[#4a4a4a] disabled:opacity-40"
            aria-label="Next track"
          >
            <SkipIcon direction="next" />
          </button>
        </div>

        <div className="mt-6 flex items-center gap-3">
          <VolumeIcon />
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#404040]">
            <div className="h-full w-3/4 rounded-full bg-[#1DB954]" />
          </div>
        </div>

        <iframe
          key={embedSrc}
          title="Spotify player"
          src={embedSrc}
          width="100%"
          height={playing ? 152 : 0}
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
          className={cn(
            'mt-6 w-full rounded-lg border-0 transition-[height] duration-300',
            !playing && 'pointer-events-none overflow-hidden',
          )}
        />
        <p className="mt-4 text-center">
          <a
            href={spotifyPlaylist.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-[#1DB954] hover:underline"
          >
            Open playlist on Spotify
          </a>
        </p>
      </motion.article>

      {hasTrackList ? (
        <motion.article
          className="flex max-h-[min(70vh,640px)] flex-col overflow-hidden rounded-xl border border-white/10 bg-[#121212] shadow-[0_20px_50px_-30px_rgba(0,0,0,0.9)]"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.06 }}
        >
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
            <p className="font-mono text-xs tracking-wide text-[#1DB954]">// PLAYLIST</p>
            <span className="text-xs text-white/45">{tracks.length} tracks</span>
          </div>
          <ul className="music-scrollbar flex-1 overflow-y-auto px-2 py-2">
            {tracks.map((track, index) => (
              <li key={`${track.id}-${index}`}>
                <TrackRow
                  track={track}
                  active={index === activeIndex}
                  onSelect={() => {
                    setActiveIndex(index)
                    setPlaying(true)
                  }}
                />
              </li>
            ))}
          </ul>
        </motion.article>
      ) : (
        <motion.article
          className="overflow-hidden rounded-xl border border-white/10 bg-[#121212] lg:col-span-1"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.06 }}
        >
          <div className="border-b border-white/10 px-5 py-4">
            <p className="font-mono text-xs tracking-wide text-[#1DB954]">// PLAYLIST</p>
            <p className="mt-1 text-sm text-white/50">
              Add <code className="text-white/70">SPOTIFY_CLIENT_ID</code> and{' '}
              <code className="text-white/70">SPOTIFY_CLIENT_SECRET</code> to{' '}
              <code className="text-white/70">.env</code> for the full track list.
            </p>
          </div>
          <iframe
            title="Spotify playlist"
            src={`https://open.spotify.com/embed/playlist/${spotifyPlaylist.id}?utm_source=generator&theme=0`}
            width="100%"
            height="480"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            className="border-0"
          />
        </motion.article>
      )}
    </section>
  )
}

function TrackRow({
  track,
  active,
  onSelect,
}: {
  track: MusicTrack
  active: boolean
  onSelect: () => void
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition',
        active
          ? 'border border-[#1DB954]/45 bg-[#1DB954]/15'
          : 'border border-transparent hover:bg-white/5',
      )}
    >
      <motion.div
        className="h-11 w-11 shrink-0 overflow-hidden rounded-md bg-[#282828]"
        whileHover={active ? undefined : { scale: 1.03 }}
      >
        {track.albumArtUrl ? (
          <img src={track.albumArtUrl} alt="" className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center text-white/30">♪</div>
        )}
      </motion.div>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium text-white">{track.title}</span>
        <span className="block truncate text-xs text-white/45">{track.artist}</span>
      </span>
      <span className="shrink-0 font-mono text-xs text-white/40">
        {formatDurationMs(track.durationMs)}
      </span>
    </button>
  )
}

function MusicPlayerSkeleton() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="h-[520px] animate-pulse rounded-xl bg-[#1a1a1a]" />
      <div className="h-[520px] animate-pulse rounded-xl bg-[#1a1a1a]" />
    </div>
  )
}

function PlayIcon() {
  return (
    <svg className="ml-0.5 h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5v14l11-7z" />
    </svg>
  )
}

function PauseIcon() {
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
    </svg>
  )
}

function SkipIcon({ direction }: { direction: 'prev' | 'next' }) {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      {direction === 'prev' ? (
        <path d="M6 6h2v12H6zm4 6l10-6v12z" />
      ) : (
        <path d="M10 12l10 6V6zm-8 6V6h2v12z" />
      )}
    </svg>
  )
}

function VolumeIcon() {
  return (
    <svg className="h-5 w-5 text-white/50" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.06c1.48-.74 2.5-2.26 2.5-4.03z" />
    </svg>
  )
}