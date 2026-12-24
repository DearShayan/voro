import type { AnimeEntry } from '../types'

/**
 * Local anime list — shaped so it can later be replaced by AniList / MAL.
 */
export const animeEntries: AnimeEntry[] = [
  {
    id: '1',
    title: "Frieren: Beyond Journey's End",
    coverImage: 'https://cdn.myanimelist.net/images/anime/1015/138006.jpg',
    status: 'watching',
    rating: 9.5,
    year: 2023,
    genres: ['Fantasy', 'Adventure'],
    favorite: true,
    blurb: 'Quiet magic and the long shadow of time — a journey that keeps unfolding after every episode.',
  },
  {
    id: '2',
    title: 'Steins;Gate',
    coverImage: 'https://cdn.myanimelist.net/images/anime/1935/127974.jpg',
    status: 'completed',
    rating: 10,
    year: 2011,
    genres: ['Sci-Fi', 'Thriller'],
    favorite: true,
    blurb: 'A slow burn that becomes unforgettable once time starts breaking.',
  },
  {
    id: '3',
    title: 'Attack on Titan',
    coverImage: 'https://cdn.myanimelist.net/images/anime/10/47347.jpg',
    status: 'completed',
    rating: 9,
    year: 2013,
    genres: ['Action', 'Drama'],
    favorite: true,
    blurb: 'Escalation as a craft — dread, politics, and payoffs that refuse to stay small.',
  },
  {
    id: '4',
    title: 'Vinland Saga',
    coverImage: 'https://cdn.myanimelist.net/images/anime/1500/103005.jpg',
    status: 'completed',
    rating: 9.5,
    year: 2019,
    genres: ['Action', 'Adventure'],
    favorite: true,
    blurb: 'A brutal Viking epic that grows into something deeper about peace and purpose.',
  },
  {
    id: '5',
    title: 'Dungeon Meshi',
    coverImage: 'https://cdn.myanimelist.net/images/anime/1711/142478.jpg',
    status: 'watching',
    rating: 8.5,
    year: 2024,
    genres: ['Comedy', 'Fantasy'],
    blurb: 'Comfort food fantasy — clever worldbuilding served one meal at a time.',
  },
  {
    id: '6',
    title: 'Orb: On the Movements of the Earth',
    coverImage: 'https://cdn.myanimelist.net/images/anime/1749/145922.jpg',
    status: 'planning',
    rating: null,
    year: 2024,
    genres: ['Historical', 'Drama'],
    blurb: 'Curiosity against dogma — on the shortlist for the next deep dive.',
  },
  {
    id: '7',
    title: 'Cowboy Bebop',
    coverImage: 'https://cdn.myanimelist.net/images/anime/4/19644.jpg',
    status: 'completed',
    rating: 9,
    year: 1998,
    genres: ['Action', 'Sci-Fi'],
    favorite: true,
    blurb: 'Cool as a jazz solo — style, melancholy, and episodes that still feel sharp.',
  },
  {
    id: '8',
    title: 'Mushishi',
    coverImage: 'https://cdn.myanimelist.net/images/anime/2/73862.jpg',
    status: 'planning',
    rating: null,
    year: 2005,
    genres: ['Fantasy', 'Slice of Life'],
    blurb: 'Soft folklore and hush — saved for nights that need quiet.',
  },
]

export function getAnimeStats(entries: AnimeEntry[]) {
  const watching = entries.filter((e) => e.status === 'watching').length
  const completed = entries.filter((e) => e.status === 'completed').length
  const planning = entries.filter((e) => e.status === 'planning').length
  const rated = entries.filter((e) => e.rating != null)
  const mean =
    rated.length === 0
      ? null
      : rated.reduce((sum, e) => sum + (e.rating ?? 0), 0) / rated.length

  return {
    total: entries.length,
    watching,
    completed,
    planning,
    mean,
    favorites: entries.filter((e) => e.favorite).length,
  }
}
