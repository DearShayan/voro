import { MalProfile } from '../components/anime/MalProfile'
import { PageMeta } from '../components/seo/PageMeta'
import { malProfile } from '../data/mal'

export function AnimePage() {
  return (
    <>
      <PageMeta
        title="Anime"
        description={`MyAnimeList profile — ${malProfile.username}.`}
        path="/anime"
      />
      <MalProfile />
    </>
  )
}