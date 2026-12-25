import { malProfile, malProfileFallback } from '../data/mal'
import type { MalSyncPayload } from '../types/malAnimelist'
import type { MalProfileData } from '../types/malProfile'

export type { MalProfileData }

const REQUEST_TIMEOUT_MS = 120_000
const REFRESH_MS = 12_000
const MAL_SYNC_CACHE_KEY = `voro-mal-sync:${malProfile.username}`

export const malRefreshIntervalMs = REFRESH_MS

export function readMalSyncCache(): MalSyncPayload | null {
  try {
    const stored = window.localStorage.getItem(MAL_SYNC_CACHE_KEY)
    if (!stored) return null

    const data: unknown = JSON.parse(stored)
    if (
      typeof data !== 'object' ||
      data === null ||
      !('profile' in data) ||
      typeof data.profile !== 'object' ||
      data.profile === null ||
      !('username' in data.profile) ||
      data.profile.username !== malProfile.username ||
      !('anime' in data.profile) ||
      typeof data.profile.anime !== 'object' ||
      data.profile.anime === null ||
      !('animelist' in data) ||
      !Array.isArray(data.animelist) ||
      !('syncedAt' in data) ||
      typeof data.syncedAt !== 'string' ||
      !('source' in data) ||
      (data.source !== 'mal-api' && data.source !== 'mal-scrape')
    ) {
      return null
    }

    return data as MalSyncPayload
  } catch {
    return null
  }
}

export function writeMalSyncCache(data: MalSyncPayload): void {
  try {
    window.localStorage.setItem(MAL_SYNC_CACHE_KEY, JSON.stringify(data))
  } catch {
    // The live sync remains usable when browser storage is unavailable or full.
  }
}

export async function loadMalSync(): Promise<{
  data: MalSyncPayload
  source: 'live' | 'fallback'
}> {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  try {
    const res = await fetch(
      `/api/mal/sync/${encodeURIComponent(malProfile.username)}?fresh=1&t=${Date.now()}`,
      {
        signal: controller.signal,
        cache: 'no-store',
        headers: { Accept: 'application/json', Pragma: 'no-cache' },
      },
    )
    if (!res.ok) throw new Error('MAL sync request failed')
    const data = (await res.json()) as MalSyncPayload & { error?: string }
    if (data.error) throw new Error(data.error)
    if (!Array.isArray(data.animelist) || !data.profile) throw new Error('MAL sync payload invalid')
    return { data, source: 'live' }
  } catch {
    return {
      data: {
        profile: malProfileFallback,
        animelist: [],
        syncedAt: new Date().toISOString(),
        source: 'mal-scrape',
      },
      source: 'fallback',
    }
  } finally {
    window.clearTimeout(timer)
  }
}

/** @deprecated Use loadMalSync */
export async function loadMalProfile(): Promise<{
  profile: MalProfileData
  source: 'live' | 'fallback'
}> {
  const { data, source } = await loadMalSync()
  return { profile: data.profile, source }
}