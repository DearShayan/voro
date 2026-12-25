import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { spotifyPlaylist } from '../../data/music'
import { formatDurationMs } from '../../lib/formatDuration'
import { loadMusicPlaylist } from '../../lib/musicPlaylist'
import type { MusicPlaylistPayload, MusicTrack } from '../../types/music'
import { cn } from '../../lib/cn'

const EMBED_PARAMS = 'utm_source=generator&theme=0'

export function MusicPlayer() {
  const [playlist, setPlaylist] = useState<MusicPlaylistPayload | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)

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
  const activeTrack = tracks[activeIndex]

  const embedSrc = useMemo(() => {
    if (activeTrack?.id && hasTrackList) {
      return `https://open.spotify.com/embed/track/${activeTrack.id}?${EMBED_PARAMS}`
    }
    return `https://open.spotify.com/embed/playlist/${spotifyPlaylist.id}?${EMBED_PARAMS}`
  }, [activeTrack?.id, hasTrackList])

  const heroImage = activeTrack?.albumArtUrl ?? playlist?.imageUrl ?? null
  const heroTitle = activeTrack?.title ?? playlist?.name ?? 'Playlist'
  const heroSubtitle =
    activeTrack?.artist ?? (hasTrackList ? '' : 'Spotify playlist')

  if (loading) {
    return <MusicPlayerSkeleton />
  }

  if (error || !playlist) {
    return (
      <div className="rounded-2xl border border-white/10 bg-[#121212]/90 p-10 text-center text-sm text-white/60">
        Could not load playlist. Restart <code className="text-[#3b82f6]">npm run dev</code> and
        check Spotify settings in <code className="text-[#3b82f6]">.env</code>.
      </div>
    )
  }

  if (!hasTrackList) {
    return <PlaylistEmbedLayout playlist={playlist} embedSrc={embedSrc} />
  }

  return (
    <section className="grid gap-4 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-5">
      <NowPlayingCard
        heroImage={heroImage}
        heroTitle={heroTitle}
        heroSubtitle={heroSubtitle}
        album={activeTrack?.album}
        durationMs={activeTrack?.durationMs ?? 0}
        embedSrc={embedSrc}
        canPrev={activeIndex > 0}
        canNext={activeIndex < tracks.length - 1}
        onPrev={() => setActiveIndex((i) => Math.max(0, i - 1))}
        onNext={() => setActiveIndex((i) => Math.min(tracks.length - 1, i + 1))}
      />

      <motion.article
        className="flex max-h-[min(76vh,680px)] flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121212] shadow-[0_24px_60px_-32px_rgba(0,0,0,0.85)]"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.05 }}
      >
        <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4">
          <p className="font-mono text-[11px] font-medium tracking-[0.2em] text-[#3b82f6]">
            # PLAYLIST
          </p>
          <span className="rounded-full bg-white/5 px-2.5 py-0.5 text-[11px] text-white/45">
            {tracks.length} tracks
          </span>
        </div>
        <ul className="music-scrollbar flex-1 overflow-y-auto px-2 py-2 sm:px-3">
          {tracks.map((track, index) => (
            <li key={`${track.id}-${index}`}>
              <TrackRow
                track={track}
                active={index === activeIndex}
                onSelect={() => setActiveIndex(index)}
              />
            </li>
          ))}
        </ul>
      </motion.article>
    </section>
  )
}

function PlaylistEmbedLayout({
  playlist,
  embedSrc,
}: {
  playlist: MusicPlaylistPayload
  embedSrc: string
}) {
  return (
    <motion.section
      className="overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-br from-[#161616] via-[#121212] to-[#0c0c0c] shadow-[0_24px_60px_-32px_rgba(0,0,0,0.9)]"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      <div className="grid lg:grid-cols-[minmax(0,320px)_1fr]">
        <div className="flex flex-col items-center border-b border-white/[0.08] px-6 py-10 text-center lg:border-b-0 lg:border-r lg:py-12">
          <p className="font-mono text-[11px] font-medium tracking-[0.2em] text-[#3b82f6]">
            # NOW PLAYING
          </p>
          <div className="relative mt-8 w-full max-w-[220px]">
            {playlist.imageUrl ? (
              <img
                src={playlist.imageUrl}
                alt=""
                className="aspect-square w-full rounded-2xl object-cover shadow-[0_20px_40px_-20px_rgba(0,0,0,0.8)] ring-1 ring-white/10"
              />
            ) : (
              <div className="flex aspect-square w-full items-center justify-center rounded-2xl bg-[#282828] text-4xl text-white/25">
                ♪
              </div>
            )}
          </div>
          <h2 className="mt-6 font-display text-2xl font-bold tracking-tight text-white">
            {playlist.name}
          </h2>
          <a
            href={spotifyPlaylist.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#1DB954]/45 bg-[#1DB954]/12 px-4 py-2 text-xs font-semibold text-[#1DB954] transition hover:bg-[#1DB954]/22"
          >
            Open on Spotify
          </a>
        </div>

        <div className="flex min-h-[420px] flex-col bg-[#0a0a0a]/50 p-3 sm:p-4 lg:min-h-[520px]">
          <p className="mb-3 px-1 font-mono text-[11px] font-medium tracking-[0.2em] text-[#3b82f6]">
            # LISTEN
          </p>
          <div className="flex flex-1 overflow-hidden rounded-xl ring-1 ring-white/[0.06]">
            <iframe
              title="Spotify playlist"
              src={embedSrc}
              width="100%"
              height="100%"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="min-h-[380px] flex-1 border-0 lg:min-h-[480px]"
            />
          </div>
        </div>
      </div>
    </motion.section>
  )
}

function NowPlayingCard({
  heroImage,
  heroTitle,
  heroSubtitle,
  album,
  durationMs,
  embedSrc,
  canPrev,
  canNext,
  onPrev,
  onNext,
}: {
  heroImage: string | null
  heroTitle: string
  heroSubtitle: string
  album?: string
  durationMs: number
  embedSrc: string
  canPrev: boolean
  canNext: boolean
  onPrev: () => void
  onNext: () => void
}) {
  return (
    <motion.article
      className="flex flex-col rounded-2xl border border-white/[0.08] bg-[#121212] p-6 shadow-[0_24px_60px_-32px_rgba(0,0,0,0.85)] sm:p-8"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <p className="font-mono text-[11px] font-medium tracking-[0.2em] text-[#3b82f6]">
        # NOW PLAYING
      </p>

      <div className="mt-6 flex flex-col items-center text-center">
        <div className="mb-6 h-44 w-44 sm:h-48 sm:w-48">
          {heroImage ? (
            <img
              src={heroImage}
              alt=""
              className="h-full w-full rounded-full object-cover shadow-lg ring-4 ring-[#282828]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center rounded-full bg-[#282828] text-3xl text-white/30">
              ♪
            </div>
          )}
        </div>
        <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-[1.65rem]">
          {heroTitle}
        </h2>
        {heroSubtitle && <p className="mt-1 text-base text-white/85">{heroSubtitle}</p>}
        {album && <p className="mt-1 text-sm text-white/40">{album}</p>}
        {durationMs > 0 && (
          <p className="mt-2 font-mono text-xs text-white/35">{formatDurationMs(durationMs)}</p>
        )}
      </div>

      <div className="mt-6 flex items-center justify-center gap-3">
        <NavButton direction="prev" disabled={!canPrev} onClick={onPrev} />
        <NavButton direction="next" disabled={!canNext} onClick={onNext} />
      </div>

      <div className="mt-6 overflow-hidden rounded-xl bg-[#181818] ring-1 ring-white/[0.06]">
        <iframe
          key={embedSrc}
          title="Spotify player"
          src={embedSrc}
          width="100%"
          height="152"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
          className="border-0"
        />
      </div>

      <a
        href={spotifyPlaylist.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 text-center text-xs font-medium text-[#3b82f6]/90 hover:text-[#3b82f6]"
      >
        Full playlist on Spotify →
      </a>
    </motion.article>
  )
}

function NavButton({
  direction,
  disabled,
  onClick,
}: {
  direction: 'prev' | 'next'
  disabled: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={cn(
        'flex h-10 w-10 items-center justify-center rounded-lg text-white transition',
        'bg-[#2a2a2a] hover:bg-[#353535] disabled:opacity-30',
      )}
      aria-label={direction === 'prev' ? 'Previous track' : 'Next track'}
    >
      <SkipIcon direction={direction} />
    </button>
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
        'mb-1 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition',
        active
          ? 'bg-[#3b82f6]/12 ring-1 ring-[#3b82f6]/35'
          : 'hover:bg-white/[0.04]',
      )}
    >
      <span className="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-[#282828]">
        {track.albumArtUrl ? (
          <img src={track.albumArtUrl} alt="" className="h-full w-full object-cover" />
        ) : (
          <span className="flex h-full items-center justify-center text-white/25">♪</span>
        )}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium text-white">{track.title}</span>
        <span className="block truncate text-xs text-white/40">{track.artist}</span>
      </span>
      <span className="shrink-0 font-mono text-[11px] text-white/35">
        {formatDurationMs(track.durationMs)}
      </span>
    </button>
  )
}

function MusicPlayerSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/5 bg-[#141414]">
      <div className="grid lg:grid-cols-2">
        <div className="h-80 animate-pulse bg-[#1a1a1a] lg:h-[520px]" />
        <div className="h-80 animate-pulse bg-[#111] lg:h-[520px]" />
      </div>
    </div>
  )
}

function SkipIcon({ direction }: { direction: 'prev' | 'next' }) {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      {direction === 'prev' ? (
        <path d="M6 6h2v12H6zm4 6l10-6v12z" />
      ) : (
        <path d="M10 12l10 6V6zm-8 6V6h2v12z" />
      )}
    </svg>
  )
}