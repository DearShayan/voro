import { spotifyPlaylist } from '../data/music'
import type { MusicPlaylistPayload } from '../types/music'

export async function loadMusicPlaylist(): Promise<MusicPlaylistPayload> {
  const res = await fetch(
    `/api/spotify/playlist/${encodeURIComponent(spotifyPlaylist.id)}?t=${Date.now()}`,
    { cache: 'no-store', headers: { Accept: 'application/json' } },
  )
  if (!res.ok) {
    throw new Error('playlist_fetch_failed')
  }
  return (await res.json()) as MusicPlaylistPayload
}