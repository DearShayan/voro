import { useEffect, useState } from 'react'

/**
 * Simulates a short async load so grids can show skeletons.
 * Swap the delay / fetcher later for a real API call.
 */
export function useDeferredData<T>(data: T, delayMs = 450): { data: T | null; loading: boolean } {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setReady(false)
    const id = window.setTimeout(() => setReady(true), delayMs)
    return () => window.clearTimeout(id)
  }, [data, delayMs])

  return { data: ready ? data : null, loading: !ready }
}
