import type { MalProfileData } from '../types/malProfile'

export const malProfile = {
  username: 'notreza',
  url: 'https://myanimelist.net/profile/notreza',
} as const

/** Used when live MAL fetch is unavailable (offline API, static deploy, etc.). */
export const malProfileFallback: MalProfileData = {
  username: malProfile.username,
  avatarUrl:
    'https://cdn.myanimelist.net/s/common/userimages/3df2624f-ab3d-4230-a5b5-69c596957b94_225w?s=b528404c02a10c05e6c26e35e668f5b4',
  lastOnline: 'Now',
  joinDate: 'Oct 29, 2025',
  anime: {
    daysWatched: 32.2,
    meanScore: 7.54,
    watching: 4,
    completed: 59,
    onHold: 0,
    dropped: 0,
    planToWatch: 1,
    totalEntries: 64,
    episodesWatched: 1937,
    rewatched: 0,
  },
}