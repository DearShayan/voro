import { DiscordCard, DiscordCardSkeleton } from '../components/discord/DiscordCard'
import { PageMeta } from '../components/seo/PageMeta'
import { discordProfile, lanyardUserId } from '../data/discord'
import { useLanyard } from '../hooks/useLanyard'

export function DiscordPage() {
  const { presence, dcdnProfile, loading, error } = useLanyard(lanyardUserId)
  const name =
    presence?.discord_user.global_name ||
    dcdnProfile?.user?.global_name ||
    discordProfile.displayName

  return (
    <>
      <PageMeta
        title="Discord"
        description={`Connect with ${name} on Discord — join ${discordProfile.serverName}.`}
        path="/discord"
      />

      <header className="mb-10 text-center">
        <h1 className="mb-2 font-display text-2xl font-bold tracking-tight text-ink dark:text-ink-inverse sm:text-3xl">
          Discord
        </h1>
        <p className="mx-auto max-w-md text-ink-muted dark:text-ink-faint">
          Live presence — what I&apos;m doing on Discord right now.
        </p>
      </header>

      {loading && !presence ? (
        <DiscordCardSkeleton />
      ) : (
        <>
          <DiscordCard profile={discordProfile} presence={presence} dcdnProfile={dcdnProfile} />
          {error && !presence && (
            <p className="mt-4 text-center text-sm text-ink-faint">
              Discord presence is unavailable right now.
            </p>
          )}
        </>
      )}
    </>
  )
}
