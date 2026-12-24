/**
 * MyAnimeList API v2 (beta)
 * @see https://myanimelist.net/apiconfig/references/api/v2
 * @see https://myanimelist.net/apiconfig/references/api/v2#operation/users_user_id_animelist_get
 */
import { execFile } from 'node:child_process'
import dns from 'node:dns'
import { promisify } from 'node:util'

dns.setDefaultResultOrder('ipv4first')

const execFileAsync = promisify(execFile)

export const MAL_API_V2_BASE = 'https://api.myanimelist.net/v2'

export interface MalApiListResponse<T> {
  data: T[]
  paging?: { previous?: string; next?: string }
}

export interface MalApiErrorBody {
  error?: string
  message?: string
}

async function malApiFetchViaFetch(
  url: string,
  clientId: string,
): Promise<Response> {
  return fetch(url, {
    headers: {
      'X-MAL-CLIENT-ID': clientId,
      Accept: 'application/json',
    },
    signal: AbortSignal.timeout(45_000),
  })
}

async function malApiFetchViaPowerShell(url: string, clientId: string): Promise<string> {
  const escapedUrl = url.replace(/'/g, "''")
  const escapedId = clientId.replace(/'/g, "''")
  const script = `
    [Console]::OutputEncoding = [System.Text.UTF8Encoding]::new()
  $h = @{ 'X-MAL-CLIENT-ID' = '${escapedId}'; Accept = 'application/json' }
  (Invoke-WebRequest -Uri '${escapedUrl}' -Headers $h -UseBasicParsing -TimeoutSec 45).Content
  `
  const { stdout } = await execFileAsync(
    'powershell.exe',
    ['-NoProfile', '-NonInteractive', '-Command', script],
    { maxBuffer: 25 * 1024 * 1024, windowsHide: true },
  )
  return stdout
}

export async function malApiGetJson<T>(
  url: string,
  clientId: string,
): Promise<T> {
  let res: Response | null = null
  try {
    res = await malApiFetchViaFetch(url, clientId)
    if (!res.ok) {
      const body = (await res.json().catch(() => ({}))) as MalApiErrorBody
      throw new Error(
        body.message || body.error || `MAL API error (${res.status})`,
      )
    }
    return (await res.json()) as T
  } catch {
    if (process.platform !== 'win32') {
      throw new Error('MAL API unreachable')
    }
    const raw = await malApiFetchViaPowerShell(url, clientId)
    const json = JSON.parse(raw) as T & MalApiErrorBody
    if ('error' in json && json.error && !('data' in json)) {
      throw new Error(json.message || json.error)
    }
    return json as T
  }
}

/** Walk `paging.next` until all pages are loaded (v2 list format). */
export async function malApiGetAllPages<T>(
  firstUrl: string,
  clientId: string,
): Promise<T[]> {
  const items: T[] = []
  let nextUrl: string | undefined = firstUrl

  while (nextUrl) {
    const page: MalApiListResponse<T> = await malApiGetJson<MalApiListResponse<T>>(
      nextUrl,
      clientId,
    )
    items.push(...page.data)
    nextUrl = page.paging?.next
    if (items.length > 5000) break
  }

  return items
}

export function malUserAnimelistUrl(
  username: string,
  params: {
    fields: string
    limit?: number
    sort?: 'list_score' | 'list_updated_at' | 'anime_title' | 'anime_start_date'
    status?: string
    nsfw?: boolean
  },
): string {
  const url = new URL(`${MAL_API_V2_BASE}/users/${encodeURIComponent(username)}/animelist`)
  url.searchParams.set('fields', params.fields)
  url.searchParams.set('limit', String(params.limit ?? 100))
  url.searchParams.set('nsfw', params.nsfw === false ? 'false' : 'true')
  if (params.sort) url.searchParams.set('sort', params.sort)
  if (params.status) url.searchParams.set('status', params.status)
  return url.toString()
}

export function malUserProfileUrl(username: string, fields: string): string {
  const url = new URL(`${MAL_API_V2_BASE}/users/${encodeURIComponent(username)}`)
  url.searchParams.set('fields', fields)
  return url.toString()
}