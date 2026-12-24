import type { Connect } from 'vite'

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

export async function fetchMalProfile(username: string): Promise<MalProfileData> {
  const res = await fetch(`https://myanimelist.net/profile/${encodeURIComponent(username)}`, {
    headers: {
      'User-Agent': 'voro-personal-site/1.0 (profile display)',
      Accept: 'text/html',
    },
  })
  if (!res.ok) throw new Error(`MAL profile fetch failed (${res.status})`)
  const html = await res.text()
  return parseMalProfileHtml(html, username)
}

const profilePattern = /^\/api\/mal\/profile\/([^/]+)\/?$/

export function malProfileApiMiddleware(): Connect.NextHandleFunction {
  return (req, res, next) => {
    if (req.method !== 'GET' || !req.url) return next()

    const path = req.url.split('?')[0] ?? ''
    const match = path.match(profilePattern)
    if (!match) return next()

    const username = decodeURIComponent(match[1])
    void fetchMalProfile(username)
      .then((data) => {
        res.setHeader('Content-Type', 'application/json; charset=utf-8')
        res.setHeader('Cache-Control', 'public, max-age=300')
        res.statusCode = 200
        res.end(JSON.stringify(data))
      })
      .catch((err: unknown) => {
        res.statusCode = 502
        res.setHeader('Content-Type', 'application/json; charset=utf-8')
        res.end(
          JSON.stringify({
            error: err instanceof Error ? err.message : 'MAL profile fetch failed',
          }),
        )
      })
  }
}