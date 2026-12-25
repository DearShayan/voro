import { execFile } from 'node:child_process'
import dns from 'node:dns'
import { promisify } from 'node:util'
import type { Connect } from 'vite'
import {
  malApiGetAllPages,
  malApiGetJson,
  malUserAnimelistUrl,
  malUserProfileUrl,
} from './mal-api-client.js'

const execFileAsync = promisify(execFile)

dns.setDefaultResultOrder('ipv4first')

type MalListStatus =
  | 'watching'
  | 'completed'
  | 'on_hold'
  | 'dropped'
  | 'plan_to_watch'

export interface MalProfileData {
  username: string
  avatarUrl: string | null
  lastOnline: string | null
  joinDate: string | null
  anime: {
    daysWatched: number
    meanScore: number
    watching: number
    completed: number
    onHold: number
    dropped: number
    planToWatch: number
    totalEntries: number
    episodesWatched: number
    rewatched: number
  }
}

export interface MalAnimelistItem {
  malId: number
  title: string
  titleEnglish: string | null
  imageUrl: string
  url: string
  status: MalListStatus
  score: number
  episodesWatched: number
  totalEpisodes: number | null
  updatedAt: number
}

interface MalApiOptions {
  malClientId?: string
  /** Pre-warm sync cache for this MAL username when the dev server starts. */
  malWarmUsername?: string
}

type MalSyncResult = Awaited<ReturnType<typeof fetchMalSync>>

const syncMemoryCache = new Map<string, { data: MalSyncResult; at: number }>()
const inflightSync = new Map<string, Promise<MalSyncResult>>()

/** With MAL API — short cache so new list entries show up quickly. */
const SYNC_FRESH_API_MS = 12_000
/** Scrape path is slow — cache a bit longer. */
const SYNC_FRESH_SCRAPE_MS = 45_000
/** Return stale cache immediately and refresh in the background. */
const SYNC_STALE_MS = 10 * 60_000

function syncFreshMs(options: MalApiOptions): number {
  return options.malClientId ? SYNC_FRESH_API_MS : SYNC_FRESH_SCRAPE_MS
}

async function ensureSyncRefresh(username: string, options: MalApiOptions): Promise<MalSyncResult> {
  const existing = inflightSync.get(username)
  if (existing) return existing

  const work = fetchMalSync(username, options)
    .then((data) => {
      syncMemoryCache.set(username, { data, at: Date.now() })
      return data
    })
    .finally(() => {
      inflightSync.delete(username)
    })

  inflightSync.set(username, work)
  return work
}

async function resolveMalSync(
  username: string,
  options: MalApiOptions,
  force = false,
): Promise<MalSyncResult> {
  const cached = syncMemoryCache.get(username)
  const age = cached ? Date.now() - cached.at : Number.POSITIVE_INFINITY
  const freshMs = syncFreshMs(options)

  if (!force && cached && age < freshMs) return cached.data

  if (!force && cached && age < SYNC_STALE_MS) {
    void ensureSyncRefresh(username, options)
    return cached.data
  }

  return ensureSyncRefresh(username, options)
}

export function warmMalSyncCache(username: string, options: MalApiOptions): void {
  void ensureSyncRefresh(username, options).catch(() => {
    // First warm may fail if MAL is slow; the next browser request will retry.
  })
}

const CACHE_SECONDS_LIST = 20

/** @see https://myanimelist.net/apiconfig/references/api/v2#operation/users_user_id_animelist_get */
const ANIMELIST_FIELDS =
  'list_status{status,score,num_episodes_watched,updated_at},num_episodes,title,main_picture,alternative_titles'

const USER_PROFILE_FIELDS =
  'anime_statistics{num_items,num_items_watching,num_items_completed,num_items_on_hold,num_items_dropped,num_items_plan_to_watch,num_days_watched,num_episodes,mean_score},picture,join_date'

const malStatusFromCode: Record<number, MalListStatus> = {
  1: 'watching',
  2: 'completed',
  3: 'on_hold',
  4: 'dropped',
  6: 'plan_to_watch',
}

const malStatusFromApi: Record<string, MalListStatus> = {
  watching: 'watching',
  completed: 'completed',
  on_hold: 'on_hold',
  dropped: 'dropped',
  plan_to_watch: 'plan_to_watch',
}

function firstMatch(html: string, pattern: RegExp): string | null {
  const m = html.match(pattern)
  return m?.[1]?.trim() ?? null
}

function parseIntStat(value: string | null): number {
  if (!value) return 0
  return Number.parseInt(value.replace(/,/g, ''), 10) || 0
}

function parseFloatStat(value: string | null): number {
  if (!value) return 0
  return Number.parseFloat(value) || 0
}

function statusCount(html: string, statusClass: string): number {
  const re = new RegExp(
    `circle anime ${statusClass}"[^>]*>[\\s\\S]*?</a><span class="di-ib fl-r lh10">(\\d+)</span>`,
  )
  return parseIntStat(firstMatch(html, re))
}

export function parseMalProfileHtml(html: string, username: string): MalProfileData {
  const statsBlock =
    html.match(/<div class="stats anime">([\s\S]*?)<\/div>\s*<div class="updates anime">/)?.[1] ?? html

  const avatarUrl =
    firstMatch(html, /class="lazyload" data-src="(https:\/\/cdn\.myanimelist\.net\/[^"]+)"/) ??
    firstMatch(html, /data-src="(https:\/\/cdn\.myanimelist\.net\/images\/userimages\/[^"]+)"/)

  return {
    username,
    avatarUrl,
    lastOnline: firstMatch(html, /Last Online<\/span><span class="user-status-data[^"]*">([^<]+)/),
    joinDate: firstMatch(html, /Joined<\/span><span class="user-status-data[^"]*">([^<]+)/),
    anime: {
      daysWatched: parseFloatStat(firstMatch(statsBlock, /Days:\s*<\/span>([\d.]+)/)),
      meanScore: parseFloatStat(
        firstMatch(statsBlock, /Mean Score:\s*<\/span>[\s\S]*?score-label[^>]*>([\d.]+)/),
      ),
      watching: statusCount(statsBlock, 'watching'),
      completed: statusCount(statsBlock, 'completed'),
      onHold: statusCount(statsBlock, 'on_hold'),
      dropped: statusCount(statsBlock, 'dropped'),
      planToWatch: statusCount(statsBlock, 'plan_to_watch'),
      totalEntries: parseIntStat(
        firstMatch(statsBlock, /Total Entries<\/span><span class="di-ib fl-r">([^<]+)/),
      ),
      episodesWatched: parseIntStat(
        firstMatch(statsBlock, /Episodes<\/span><span class="di-ib fl-r">([^<]+)/),
      ),
      rewatched: parseIntStat(
        firstMatch(statsBlock, /Rewatched<\/span><span class="di-ib fl-r">([^<]+)/),
      ),
    },
  }
}

function extractDataItemsJson(html: string): string {
  const key = 'data-items="'
  const anchor = html.indexOf(key)
  if (anchor === -1) throw new Error('MAL animelist data-items not found')
  let i = anchor + key.length
  if (html[i] !== '[') throw new Error('MAL animelist data-items invalid')
  let depth = 0
  const begin = i
  for (; i < html.length; i++) {
    const char = html[i]
    if (char === '[') depth++
    else if (char === ']') {
      depth--
      if (depth === 0) {
        return html.slice(begin, i + 1)
      }
    }
  }
  throw new Error('MAL animelist data-items truncated')
}

interface ScrapedListRow {
  status: number
  score: number
  num_watched_episodes: number
  updated_at: number
  anime_title: string
  anime_title_eng?: string
  anime_num_episodes?: number
  anime_id: number
  anime_image_path?: string
  anime_url?: string
}

function mapScrapedRow(row: ScrapedListRow): MalAnimelistItem {
  const path = row.anime_url ?? `/anime/${row.anime_id}`
  return {
    malId: row.anime_id,
    title: row.anime_title,
    titleEnglish: row.anime_title_eng ?? null,
    imageUrl: row.anime_image_path ?? '',
    url: path.startsWith('http') ? path : `https://myanimelist.net${path}`,
    status: malStatusFromCode[row.status] ?? 'watching',
    score: row.score,
    episodesWatched: row.num_watched_episodes,
    totalEpisodes: row.anime_num_episodes ?? null,
    updatedAt: row.updated_at,
  }
}

export function parseMalAnimelistHtml(html: string): MalAnimelistItem[] {
  const encoded = extractDataItemsJson(html)
  const json = encoded.replace(/&quot;/g, '"').replace(/&amp;/g, '&')
  const rows = JSON.parse(json) as ScrapedListRow[]
  return rows
    .map(mapScrapedRow)
    .sort((a, b) => b.updatedAt - a.updatedAt)
}

async function malFetchHtmlViaFetch(url: string): Promise<string> {
  const res = await fetch(url, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
      Accept: 'text/html,application/json',
      'Accept-Language': 'en-US,en;q=0.9',
    },
    signal: AbortSignal.timeout(45_000),
  })
  if (!res.ok) throw new Error(`MAL request failed (${res.status})`)
  return res.text()
}

async function malFetchHtmlViaPowerShell(url: string): Promise<string> {
  const escaped = url.replace(/'/g, "''")
  const script = `
    [Console]::OutputEncoding = [System.Text.UTF8Encoding]::new()
    (Invoke-WebRequest -Uri '${escaped}' -UseBasicParsing -TimeoutSec 45).Content
  `
  const { stdout } = await execFileAsync(
    'powershell.exe',
    ['-NoProfile', '-NonInteractive', '-Command', script],
    { maxBuffer: 20 * 1024 * 1024, windowsHide: true },
  )
  if (!stdout || stdout.length < 200) throw new Error('MAL PowerShell fetch returned empty body')
  return stdout
}

async function malFetchHtml(url: string): Promise<string> {
  let lastError: unknown
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      return await malFetchHtmlViaFetch(url)
    } catch (err) {
      lastError = err
    }
  }

  if (process.platform === 'win32') {
    try {
      return await malFetchHtmlViaPowerShell(url)
    } catch (err) {
      lastError = err
    }
  }

  throw lastError instanceof Error ? lastError : new Error('MAL request failed')
}

export async function fetchMalProfile(username: string): Promise<MalProfileData> {
  const html = await malFetchHtml(
    `https://myanimelist.net/profile/${encodeURIComponent(username)}`,
  )
  return parseMalProfileHtml(html, username)
}

export async function fetchMalAnimelistScrape(username: string): Promise<MalAnimelistItem[]> {
  const html = await malFetchHtml(
    `https://myanimelist.net/animelist/${encodeURIComponent(username)}?status=7`,
  )
  return parseMalAnimelistHtml(html)
}

interface MalApiListItem {
  node: {
    id: number
    title: string
    main_picture?: { medium?: string; large?: string }
    alternative_titles?: { en?: string }
    num_episodes?: number
  }
  list_status: {
    status: string
    score: number
    num_episodes_watched: number
    updated_at: string
  }
}

function mapApiAnimelistEntry(entry: MalApiListItem): MalAnimelistItem {
  const node = entry.node
  const list = entry.list_status
  return {
    malId: node.id,
    title: node.title,
    titleEnglish: node.alternative_titles?.en ?? null,
    imageUrl: node.main_picture?.large ?? node.main_picture?.medium ?? '',
    url: `https://myanimelist.net/anime/${node.id}`,
    status: malStatusFromApi[list.status] ?? 'watching',
    score: list.score,
    episodesWatched: list.num_episodes_watched,
    totalEpisodes: node.num_episodes ?? null,
    updatedAt: Date.parse(list.updated_at) || 0,
  }
}

async function fetchMalAnimelistApi(
  username: string,
  clientId: string,
): Promise<MalAnimelistItem[]> {
  const firstUrl = malUserAnimelistUrl(username, {
    fields: ANIMELIST_FIELDS,
    limit: 100,
    sort: 'list_updated_at',
    nsfw: true,
  })
  const rows = await malApiGetAllPages<MalApiListItem>(firstUrl, clientId)
  return rows.map(mapApiAnimelistEntry).sort((a, b) => b.updatedAt - a.updatedAt)
}

interface MalApiUserProfile {
  name: string
  picture?: string
  join_date?: string
  anime_statistics?: {
    num_items?: number
    num_items_watching?: number
    num_items_completed?: number
    num_items_on_hold?: number
    num_items_dropped?: number
    num_items_plan_to_watch?: number
    num_days_watched?: number
    num_episodes?: number
    mean_score?: number
  }
}

async function fetchMalProfileApi(username: string, clientId: string): Promise<MalProfileData> {
  const url = malUserProfileUrl(username, USER_PROFILE_FIELDS)
  const user = await malApiGetJson<MalApiUserProfile>(url, clientId)
  const stats = user.anime_statistics ?? {}

  return {
    username: user.name || username,
    avatarUrl: user.picture ?? null,
    lastOnline: null,
    joinDate: user.join_date ? formatMalJoinDate(user.join_date) : null,
    anime: {
      daysWatched: stats.num_days_watched ?? 0,
      meanScore: stats.mean_score ?? 0,
      watching: stats.num_items_watching ?? 0,
      completed: stats.num_items_completed ?? 0,
      onHold: stats.num_items_on_hold ?? 0,
      dropped: stats.num_items_dropped ?? 0,
      planToWatch: stats.num_items_plan_to_watch ?? 0,
      totalEntries: stats.num_items ?? 0,
      episodesWatched: stats.num_episodes ?? 0,
      rewatched: 0,
    },
  }
}

function formatMalJoinDate(iso: string): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export async function fetchMalAnimelist(
  username: string,
  options: MalApiOptions,
): Promise<{ items: MalAnimelistItem[]; source: 'mal-api' | 'mal-scrape' }> {
  if (options.malClientId) {
    try {
      const items = await fetchMalAnimelistApi(username, options.malClientId)
      return { items, source: 'mal-api' }
    } catch {
      // fall through to scrape — see MAL API v2 client_auth docs
    }
  }
  const items = await fetchMalAnimelistScrape(username)
  return { items, source: 'mal-scrape' }
}

export async function fetchMalSync(
  username: string,
  options: MalApiOptions,
): Promise<{
  profile: MalProfileData
  animelist: MalAnimelistItem[]
  source: 'mal-api' | 'mal-scrape'
}> {
  if (options.malClientId) {
    try {
      const profile = await fetchMalProfileApi(username, options.malClientId)
      let animelist = await fetchMalAnimelistApi(username, options.malClientId)
      const expected = profile.anime.totalEntries

      if (expected > 0 && animelist.length < expected) {
        try {
          const scraped = await fetchMalAnimelistScrape(username)
          if (scraped.length > animelist.length) {
            animelist = scraped
            return { profile, animelist, source: 'mal-scrape' }
          }
        } catch {
          // keep API list
        }
      }

      return { profile, animelist, source: 'mal-api' }
    } catch {
      // fallback below
    }
  }

  const [profile, list] = await Promise.all([
    fetchMalProfile(username),
    fetchMalAnimelistScrape(username),
  ])
  return {
    profile,
    animelist: list,
    source: 'mal-scrape',
  }
}

function sendJson(
  res: { statusCode: number; setHeader: (k: string, v: string) => void; end: (b: string) => void },
  status: number,
  body: unknown,
  cache: 'sync' | 'short' | false = 'short',
) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  if (cache === 'sync') {
    res.setHeader('Cache-Control', 'no-store, max-age=0')
  } else if (cache === 'short') {
    res.setHeader('Cache-Control', `public, max-age=${CACHE_SECONDS_LIST}`)
  }
  res.end(JSON.stringify(body))
}

const profilePattern = /^\/api\/mal\/profile\/([^/]+)\/?$/
const animelistPattern = /^\/api\/mal\/animelist\/([^/]+)\/?$/
const syncPattern = /^\/api\/mal\/sync\/([^/]+)\/?$/

let malWarmStarted = false

export function malProfileApiMiddleware(options: MalApiOptions = {}): Connect.NextHandleFunction {
  if (!malWarmStarted && options.malWarmUsername) {
    malWarmStarted = true
    warmMalSyncCache(options.malWarmUsername, options)
  }

  return (req, res, next) => {
    if (req.method !== 'GET' || !req.url) return next()

    const path = req.url.split('?')[0] ?? ''

    const syncMatch = path.match(syncPattern)
    if (syncMatch) {
      const username = decodeURIComponent(syncMatch[1])
      const query = req.url.includes('?') ? req.url.split('?')[1] : ''
      const force = new URLSearchParams(query).get('fresh') === '1'
      void resolveMalSync(username, options, force)
        .then((data) =>
          sendJson(
            res,
            200,
            {
              ...data,
              syncedAt: new Date().toISOString(),
            },
            'sync',
          ),
        )
        .catch((err: unknown) =>
          sendJson(
            res,
            502,
            { error: err instanceof Error ? err.message : 'MAL sync failed' },
            false,
          ),
        )
      return
    }

    const listMatch = path.match(animelistPattern)
    if (listMatch) {
      const username = decodeURIComponent(listMatch[1])
      void fetchMalAnimelist(username, options)
        .then(({ items, source }) =>
          sendJson(res, 200, {
            animelist: items,
            source,
            syncedAt: new Date().toISOString(),
          }),
        )
        .catch((err: unknown) =>
          sendJson(
            res,
            502,
            { error: err instanceof Error ? err.message : 'MAL animelist failed' },
            false,
          ),
        )
      return
    }

    const profileMatch = path.match(profilePattern)
    if (profileMatch) {
      const username = decodeURIComponent(profileMatch[1])
      void fetchMalProfile(username)
        .then((data) => sendJson(res, 200, data))
        .catch((err: unknown) =>
          sendJson(
            res,
            502,
            { error: err instanceof Error ? err.message : 'MAL profile fetch failed' },
            false,
          ),
        )
      return
    }

    next()
  }
}