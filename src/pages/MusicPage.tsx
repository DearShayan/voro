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

      <header className="mb-8 text-center sm:mb-10">
        <h1 className="font-display text-2xl font-semibold tracking-tight text-ink dark:text-ink-inverse sm:text-3xl">
          Music
        </h1>
        <p className="mx-auto mt-2 max-w-md text-sm text-ink-muted dark:text-ink-faint">
          Rock &amp; metal picks — synced from{' '}
          <a
            href={spotifyPlaylist.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline"
          >
            Spotify
          </a>
          .
        </p>
      </header>

      <div className="mx-auto max-w-5xl">
        <MusicPlayer />
      </div>
    </>
  )
}