import { useEffect, useState } from 'react'
import {
  fetchDcdnProfile,
  fetchLanyard,
  type DcdnProfile,
  type LanyardPresence,
} from '../lib/lanyard'

const REFRESH_MS = 20_000

export function useLanyard(userId: string) {
  const [presence, setPresence] = useState<LanyardPresence | null>(null)
  const [dcdnProfile, setDcdnProfile] = useState<DcdnProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    let cancelled = false

    async function load() {
      const [lanyardRes, dcdnRes] = await Promise.allSettled([
        fetchLanyard(userId),
        fetchDcdnProfile(userId),
      ])
      if (cancelled) return

      if (lanyardRes.status === 'fulfilled') {
        setPresence(lanyardRes.value)
        setError(false)
      } else {
        setError(true)
      }

      if (dcdnRes.status === 'fulfilled') {
        setDcdnProfile(dcdnRes.value)
      }

      setLoading(false)
    }

    void load()
    const timer = window.setInterval(() => void load(), REFRESH_MS)
    return () => {
      cancelled = true
      window.clearInterval(timer)
    }
  }, [userId])

  return { presence, dcdnProfile, loading, error }
}
