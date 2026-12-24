import { PageMeta } from '../components/seo/PageMeta'
import { AboutSection } from '../components/home/AboutSection'
import { ContactSection } from '../components/home/ContactSection'
import { GamesSection } from '../components/home/GamesSection'
import { Hero } from '../components/home/Hero'
import { SkillsSection } from '../components/home/SkillsSection'
import { site } from '../data/site'

export function HomePage() {
  return (
    <>
      <PageMeta
        title={site.name}
        description={`${site.fullName} — ${site.tagline}. Personal site for projects, anime, games, and Discord.`}
        path="/"
      />

      <Hero />
      <AboutSection />
      <SkillsSection />
      <GamesSection />
      <ContactSection />
    </>
  )
}
