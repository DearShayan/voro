import { MusicPlayer } from '../components/music/MusicPlayer'
import { PageMeta } from '../components/seo/PageMeta'
import { spotifyPlaylist } from '../data/music'
import { site } from '../data/site'

export function MusicPage() {
  return (
    <>
      <PageMeta
        title="Music"
        description={`${site.fullName} — Spotify playlist.`}
        path="/music"
      />

      <div className="mx-auto max-w-5xl">
        <header className="mb-8 text-center sm:mb-9">
          <h1 className="font-display text-2xl font-semibold tracking-tight text-ink dark:text-ink-inverse sm:text-3xl">
            Music
          </h1>
          <p className="mx-auto mt-2 max-w-md text-sm text-ink-muted dark:text-ink-faint">
            Rock &amp; metal picks —{' '}
            <a
              href={spotifyPlaylist.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1DB954] hover:underline"
            >
              Spotify playlist
            </a>
          </p>
        </header>

        <div className="relative">
          <div
            className="pointer-events-none absolute -inset-x-8 -top-12 -z-10 h-64 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.14),transparent_70%)]"
            aria-hidden="true"
          />
          <MusicPlayer />
        </div>
      </div>
    </>
  )
}