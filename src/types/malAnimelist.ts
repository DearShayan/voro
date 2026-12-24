export type MalListStatus =
  | 'watching'
  | 'completed'
  | 'on_hold'
  | 'dropped'
  | 'plan_to_watch'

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

import type { MalProfileData } from './malProfile'

export interface MalSyncPayload {
  profile: MalProfileData
  animelist: MalAnimelistItem[]
  syncedAt: string
  source: 'mal-api' | 'mal-scrape'
}