import type { Connect } from 'vite'

const SPOTIFY_TOKEN_URL = 'https://accounts.spotify.com/api/token'
const SPOTIFY_API_BASE = 'https://api.spotify.com/v1'

export interface SpotifyTrackDto {
  id: string
  title: string
  artist: string
  album: string
  durationMs: number
  albumArtUrl: string | null
}

export interface SpotifyPlaylistDto {
  name: string
  imageUrl: string | null
  tracks: SpotifyTrackDto[]
  source: 'spotify-api' | 'embed-fallback'
}

interface SpotifyApiOptions {
  spotifyClientId?: string
  spotifyClientSecret?: string
}

interface SpotifyTokenResponse {
  access_token: string
  token_type: string
  expires_in: number
}

interface SpotifyPlaylistResponse {
  name: string
  images?: { url: string }[]
  tracks: {
    items: {
      track: {
        id: string
        name: string
        duration_ms: number
        artists: { name: string }[]
        album: { name: string; images?: { url: string }[] }
      } | null
    }[]
    next: string | null
  }
}

let cachedToken: { token: string; expiresAt: number } | null = null

async function getAccessToken(clientId: string, clientSecret: string): Promise<string> {
  if (cachedToken && Date.now() < cachedToken.expiresAt - 60_000) {
    return cachedToken.token
  }

  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString('base64')
  const res = await fetch(SPOTIFY_TOKEN_URL, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${basic}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: 'grant_type=client_credentials',
    signal: AbortSignal.timeout(20_000),
  })

  if (!res.ok) throw new Error(`Spotify token failed (${res.status})`)
  const json = (await res.json()) as SpotifyTokenResponse
  cachedToken = {
    token: json.access_token,
    expiresAt: Date.now() + json.expires_in * 1000,
  }
  return json.access_token
}

function mapPlaylistItem(item: SpotifyPlaylistResponse['tracks']['items'][number]): SpotifyTrackDto | null {
  const track = item.track
  if (!track?.id) return null
  return {
    id: track.id,
    title: track.name,
    artist: track.artists.map((a) => a.name).join(', '),
    album: track.album.name,
    durationMs: track.duration_ms,
    albumArtUrl: track.album.images?.[0]?.url ?? null,
  }
}

interface SpotifyTracksPage {
  items: SpotifyPlaylistResponse['tracks']['items']
  next: string | null
}

async function fetchPlaylistViaApi(
  playlistId: string,
  clientId: string,
  clientSecret: string,
): Promise<SpotifyPlaylistDto> {
  const token = await getAccessToken(clientId, clientSecret)
  const fields =
    'name,images,tracks.items(track(id,name,duration_ms,artists(name),album(name,images))),tracks.next'

  const firstUrl = `${SPOTIFY_API_BASE}/playlists/${encodeURIComponent(playlistId)}?fields=${encodeURIComponent(fields)}&market=from_token`
  const res = await fetch(firstUrl, {
    headers: { Authorization: `Bearer ${token}` },
    signal: AbortSignal.timeout(45_000),
  })
  if (!res.ok) throw new Error(`Spotify playlist failed (${res.status})`)
  const playlist = (await res.json()) as SpotifyPlaylistResponse

  const name = playlist.name
  const imageUrl = playlist.images?.[0]?.url ?? null
  const allItems: SpotifyPlaylistResponse['tracks']['items'] = [...playlist.tracks.items]

  let nextUrl: string | null = playlist.tracks.next
  while (nextUrl && allItems.length < 500) {
    const pageRes = await fetch(nextUrl, {
      headers: { Authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(45_000),
    })
    if (!pageRes.ok) break
    const page = (await pageRes.json()) as SpotifyTracksPage
    allItems.push(...page.items)
    nextUrl = page.next
  }

  const tracks = allItems
    .map(mapPlaylistItem)
    .filter((t): t is SpotifyTrackDto => t !== null)

  return { name, imageUrl, tracks, source: 'spotify-api' }
}

async function fetchPlaylistOEmbed(playlistId: string): Promise<{ name: string; imageUrl: string | null }> {
  const playlistUrl = `https://open.spotify.com/playlist/${playlistId}`
  const res = await fetch(
    `https://open.spotify.com/oembed?url=${encodeURIComponent(playlistUrl)}`,
    { signal: AbortSignal.timeout(15_000) },
  )
  if (!res.ok) return { name: 'Playlist', imageUrl: null }
  const data = (await res.json()) as { title?: string; thumbnail_url?: string }
  return {
    name: data.title?.replace(/\s*\|\s*Spotify\s*$/i, '').trim() ?? 'Playlist',
    imageUrl: data.thumbnail_url ?? null,
  }
}

const playlistPattern = /^\/api\/spotify\/playlist\/([^/]+)\/?$/

export function spotifyPlaylistApiMiddleware(
  options: SpotifyApiOptions = {},
): Connect.NextHandleFunction {
  return (req, res, next) => {
    if (req.method !== 'GET' || !req.url) return next()

    const path = req.url.split('?')[0] ?? ''
    const playlistMatch = path.match(playlistPattern)
    if (!playlistMatch) return next()

    const playlistId = decodeURIComponent(playlistMatch[1])

    void (async () => {
      const { spotifyClientId, spotifyClientSecret } = options
      if (spotifyClientId && spotifyClientSecret) {
        try {
          const data = await fetchPlaylistViaApi(playlistId, spotifyClientId, spotifyClientSecret)
          sendJson(res, 200, data)
          return
        } catch {
          // try embed fallback
        }
      }

      const meta = await fetchPlaylistOEmbed(playlistId)
      sendJson(res, 200, {
        name: meta.name,
        imageUrl: meta.imageUrl,
        tracks: [] as SpotifyTrackDto[],
        source: 'embed-fallback' as const,
      })
    })().catch((err: unknown) => {
      sendJson(res, 502, {
        error: err instanceof Error ? err.message : 'Spotify fetch failed',
      })
    })
  }
}

function sendJson(
  res: { statusCode: number; setHeader: (k: string, v: string) => void; end: (b: string) => void },
  status: number,
  body: unknown,
) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', 'public, max-age=120')
  res.end(JSON.stringify(body))
}