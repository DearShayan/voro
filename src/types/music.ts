export interface MusicTrack {
  id: string
  title: string
  artist: string
  album: string
  durationMs: number
  albumArtUrl: string | null
}

export interface MusicPlaylistPayload {
  name: string
  imageUrl: string | null
  tracks: MusicTrack[]
  source: 'spotify-api' | 'fallback'
}