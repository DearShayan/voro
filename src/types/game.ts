export type GameStatus = 'playing' | 'completed' | 'backlog' | 'dropped'
export type GamePlatform = 'PC' | 'PS5' | 'Switch' | 'Mobile' | 'Xbox'

export interface GameEntry {
  id: string
  title: string
  coverImage: string
  status: GameStatus
  platform: GamePlatform
  /** Personal rating out of 10 */
  rating: number | null
  hours?: number
  genre?: string
}
