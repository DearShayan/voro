import { malProfile, malProfileFallback } from '../data/mal'
import type { MalSyncPayload } from '../types/malAnimelist'
import type { MalProfileData } from '../types/malProfile'

export type { MalProfileData }

const REQUEST_TIMEOUT_MS = 45_000
const REFRESH_MS = 3 * 60_000

export const malRefreshIntervalMs = REFRESH_MS

export async function loadMalSync(): Promise<{
  data: MalSyncPayload
  source: 'live' | 'fallback'
}> {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  try {
    const res = await fetch(
      `/api/mal/sync/${encodeURIComponent(malProfile.username)}`,
      { signal: controller.signal },
    )
    if (!res.ok) throw new Error('MAL sync request failed')
    const data = (await res.json()) as MalSyncPayload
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