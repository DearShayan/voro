import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { socialLinks } from '../../data/site'
import { cn } from '../../lib/cn'
import type { SocialIcon } from '../../types'

const channelMeta: Partial<Record<SocialIcon, { hint: string; node: ReactNode }>> = {
  github: {
    hint: 'Code & experiments',
    node: <GitHubGlyph />,
  },
  discord: {
    hint: 'Live presence',
    node: <DiscordGlyph />,
  },
  email: {
    hint: 'Direct line',
    node: <EmailGlyph />,
  },
}

export function ContactSection() {
  const email = socialLinks.find((link) => link.icon === 'email')

  return (
    <section
      id="contact"
      className="relative scroll-mt-28 overflow-hidden border-t border-line transition-colors duration-theme dark:border-line-dark"
    >
      <div
        className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-accent/[0.06] blur-3xl dark:bg-accent/[0.09]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-content px-4 py-24 sm:px-6 sm:py-32">
        <div className="grid items-start gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-6 flex items-center gap-4">
              <span className="font-display text-xs tabular-nums text-ink-faint">04</span>
              <span className="h-px w-8 bg-line dark:bg-line-dark" aria-hidden="true" />
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-ink-muted dark:text-ink-faint">
                Contact
              </p>
            </div>

            <h2 className="pb-[0.08em] font-display text-[clamp(2.4rem,5vw,3.75rem)] font-bold leading-[1.1] tracking-tight text-ink dark:text-ink-inverse">
              Let&apos;s talk.
            </h2>
            <p className="mt-5 max-w-md text-pretty text-base leading-relaxed text-ink-muted dark:text-ink-faint sm:text-lg">
              Open to thoughtful collaborations, small tools, and quiet conversations.
              Prefer email for anything serious — Discord for the quick ping.
            </p>

            {email && (
              <a
                href={email.href}
                className="group mt-10 inline-flex items-center gap-3 rounded-full border border-line bg-surface-raised px-5 py-3 text-sm font-medium text-ink transition-colors duration-theme hover:border-accent hover:text-accent dark:border-line-dark dark:bg-surface-dark-raised dark:text-ink-inverse dark:hover:border-accent dark:hover:text-accent"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/10 text-accent">
                  <EmailGlyph />
                </span>
                <span>Start with email</span>
                <span
                  aria-hidden="true"
                  className="text-ink-faint transition-transform duration-theme group-hover:translate-x-0.5 group-hover:text-accent"
                >
                  →
                </span>
              </a>
            )}
          </motion.div>

          <motion.ul
            className="space-y-3"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.08 } },
            }}
          >
            {socialLinks.map((link) => {
              const meta = channelMeta[link.icon] ?? {
                hint: 'Get in touch',
                node: <EmailGlyph />,
              }
              const classes = cn(
                'group flex items-center gap-4 rounded-xl border border-line bg-surface-raised/70 px-4 py-4 transition-colors duration-theme',
                'hover:border-accent/40 hover:bg-surface-raised',
                'dark:border-line-dark dark:bg-surface-dark-raised/60 dark:hover:border-accent/35 dark:hover:bg-surface-dark-raised',
              )

              const inner = (
                <>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-muted text-ink dark:border-line-dark dark:bg-surface-dark-muted dark:text-ink-inverse">
                    {meta.node}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium text-ink transition-colors duration-theme group-hover:text-accent dark:text-ink-inverse">
                      {link.label}
                    </span>
                    <span className="mt-0.5 block text-sm text-ink-faint">{meta.hint}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-ink-faint transition-transform duration-theme group-hover:translate-x-1 group-hover:text-accent"
                  >
                    →
                  </span>
                </>
              )

              return (
                <motion.li
                  key={link.label}
                  variants={{
                    hidden: { opacity: 0, y: 14 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
                  }}
                >
                  {link.href.startsWith('/') ? (
                    <Link to={link.href} className={classes}>
                      {inner}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                      rel={
                        link.href.startsWith('mailto:')
                          ? undefined
                          : 'noreferrer noopener'
                      }
                      className={classes}
                    >
                      {inner}
                    </a>
                  )}
                </motion.li>
              )
            })}
          </motion.ul>
        </div>
      </div>
    </section>
  )
}

function GitHubGlyph() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.55-1.14-4.55-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.7 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.8c.85 0 1.7.12 2.5.34 1.9-1.32 2.74-1.05 2.74-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.8 0 .27.18.59.69.48A10.03 10.03 0 0 0 22 12.26C22 6.58 17.52 2 12 2z"
      />
    </svg>
  )
}

function DiscordGlyph() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.865-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.74 19.74 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.058a.082.082 0 0 0 .031.056 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.873-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.1 13.1 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.125-.094.251-.192.372-.292a.074.074 0 0 1 .078-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.363 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.029.077.077 0 0 0 .032-.055c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"
      />
    </svg>
  )
}

function EmailGlyph() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4 7.5 12 13l8-5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
