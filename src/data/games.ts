import type { GameEntry } from '../types/game'

/** Local games list — easy to extend or swap for an API later. */
export const games: GameEntry[] = [
  {
    id: '1',
    title: 'Counter-Strike 2',
    coverImage:
      'https://cdn.cloudflare.steamstatic.com/steam/apps/730/library_600x900.jpg',
    status: 'playing',
    platform: 'PC',
    rating: 9,
    hours: 1200,
    genre: 'FPS',
  },
  {
    id: '2',
    title: 'Genshin Impact',
    coverImage: '/images/games/genshin.png',
    status: 'playing',
    platform: 'PC',
    rating: 8.5,
    hours: 480,
    genre: 'Action RPG',
  },
  {
    id: '3',
    title: 'Hunt: Showdown',
    coverImage:
      'https://cdn.cloudflare.steamstatic.com/steam/apps/594650/library_600x900.jpg',
    status: 'playing',
    platform: 'PC',
    rating: 9,
    hours: 320,
    genre: 'Extraction shooter',
  },
  {
    id: '4',
    title: 'Fortnite',
    coverImage:
      'https://images.igdb.com/igdb/image/upload/t_cover_big/co2ekt.jpg',
    status: 'playing',
    platform: 'PC',
    rating: 8,
    hours: 420,
    genre: 'Battle Royale',
  },
  {
    id: '5',
    title: 'Roblox',
    coverImage: '/images/games/roblox.png',
    status: 'playing',
    platform: 'PC',
    rating: 7.5,
    hours: 280,
    genre: 'Sandbox',
  },
  {
    id: '6',
    title: 'Rust',
    coverImage:
      'https://cdn.cloudflare.steamstatic.com/steam/apps/252490/library_600x900.jpg',
    status: 'completed',
    platform: 'PC',
    rating: 8,
    hours: 640,
    genre: 'Survival',
  },
]
