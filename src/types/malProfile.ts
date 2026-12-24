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