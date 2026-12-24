import { malProfile, malProfileFallback } from '../data/mal'
import type { MalProfileData } from '../types/malProfile'

export type { MalProfileData }

const REQUEST_TIMEOUT_MS = 12_000

export async function loadMalProfile(): Promise<{
  profile: MalProfileData
  source: 'live' | 'fallback'
}> {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  try {
    const res = await fetch(
      `/api/mal/profile/${encodeURIComponent(malProfile.username)}`,
      { signal: controller.signal },
    )
    if (!res.ok) throw new Error('MAL profile request failed')
    const profile = (await res.json()) as MalProfileData
    return { profile, source: 'live' }
  } catch {
    return { profile: malProfileFallback, source: 'fallback' }
  } finally {
    window.clearTimeout(timer)
  }
}