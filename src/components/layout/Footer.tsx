import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { pageLinks, sectionLinks } from '../../data/nav'
import { site, socialLinks } from '../../data/site'
import { Logo } from '../ui/Logo'
import { cn } from '../../lib/cn'
import type { SocialIcon } from '../../types'

const socialIcons: Record<SocialIcon, ReactNode> = {
  github: <GitHubIcon />,
  discord: <DiscordIcon />,
  email: <EmailIcon />,
  twitter: <TwitterIcon />,
  linkedin: <LinkedInIcon />,
}

const weeklyHours = [
  { day: 'Monday', hours: '12:00 PM - 6:00 AM' },
  { day: 'Tuesday', hours: '12:00 PM - 6:00 AM' },
  { day: 'Wednesday', hours: '12:00 PM - 6:00 AM' },
  { day: 'Thursday', hours: '12:00 PM - 6:00 AM' },
  { day: 'Friday', hours: '12:00 PM - 8:00 PM', highlighted: true },
  { day: 'Saturday', hours: '12:00 PM - 6:00 AM' },
  { day: 'Sunday', hours: '12:00 PM - 6:00 AM' },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="mt-auto border-t border-line transition-colors duration-theme dark:border-line-dark">
      <div className="mx-auto max-w-content px-4 py-14 sm:px-6 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-3">
            <Link
              to="/#top"
              className="inline-flex transition-opacity duration-theme hover:opacity-80"
              aria-label="Shayan home"
            >
              <Logo size="md" />
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-muted dark:text-ink-faint">
              {site.tagline}
            </p>
            <ul className="mt-6 flex gap-2">
              {socialLinks.map((link) => {
                const icon = socialIcons[link.icon]
                const classes = cn(
                  'inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line',
                  'text-ink-muted transition-colors duration-theme',
                  'hover:border-accent hover:text-accent',
                  'dark:border-line-dark dark:text-ink-faint dark:hover:border-accent dark:hover:text-accent',
                )

                return (
                  <li key={link.label}>
                    {link.href.startsWith('/') ? (
                      <Link
                        to={link.href}
                        className={classes}
                        aria-label={link.label}
                        title={link.label}
                      >
                        {icon}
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
                        aria-label={link.label}
                        title={link.label}
                      >
                        {icon}
                      </a>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="mb-5 text-xs font-semibold uppercase tracking-wide text-accent">
              // Navigate
            </p>
            <ul className="space-y-2.5">
              {sectionLinks.map((link) => (
                <li key={link.id}>
                  <Link
                    to={`/#${link.id}`}
                    className="text-sm text-ink-muted transition-colors duration-theme hover:text-accent dark:text-ink-faint"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="mb-5 text-xs font-semibold uppercase tracking-wide text-accent">
              // Pages
            </p>
            <ul className="space-y-2.5">
              {pageLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-ink-muted transition-colors duration-theme hover:text-accent dark:text-ink-faint"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="mb-5 text-xs font-semibold uppercase tracking-wide text-accent">
              // Contact
            </p>
            <ul className="space-y-3">
              {socialLinks
                .filter((link) => link.icon === 'email' || link.icon === 'discord')
                .map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith('/') ? (
                      <Link
                        to={link.href}
                        className="text-sm text-ink-muted transition-colors duration-theme hover:text-accent dark:text-ink-faint"
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        className="text-sm text-ink-muted transition-colors duration-theme hover:text-accent dark:text-ink-faint"
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-accent">
              // Hours
            </p>
            <ul>
              {weeklyHours.map(({ day, hours, highlighted }) => (
                <li
                  key={day}
                  className={cn(
                    'flex items-center justify-between gap-2 border-b border-dotted border-line py-2 last:border-0 dark:border-line-dark',
                    highlighted && 'text-red-500',
                  )}
                >
                  <span className="text-xs font-medium text-ink dark:text-ink-inverse">
                    {day}
                  </span>
                  <span
                    className={cn(
                      'whitespace-nowrap text-xs text-ink-faint',
                      highlighted && 'text-red-500',
                    )}
                  >
                    {hours}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 dark:border-line-dark sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ink-faint">© {year} {site.name}. All rights reserved.</p>
          <p className="text-xs text-accent">Crafted with code.</p>
        </div>
      </div>
    </footer>
  )
}

function GitHubIcon() {
  return (
    <svg className="h-[1.125rem] w-[1.125rem]" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.55-1.14-4.55-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.7 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.8c.85 0 1.7.12 2.5.34 1.9-1.32 2.74-1.05 2.74-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.8 0 .27.18.59.69.48A10.03 10.03 0 0 0 22 12.26C22 6.58 17.52 2 12 2z"
      />
    </svg>
  )
}

function DiscordIcon() {
  return (
    <svg className="h-[1.125rem] w-[1.125rem]" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.865-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.74 19.74 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.058a.082.082 0 0 0 .031.056 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.873-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.1 13.1 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.125-.094.251-.192.372-.292a.074.074 0 0 1 .078-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.363 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.029.077.077 0 0 0 .032-.055c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"
      />
    </svg>
  )
}

function EmailIcon() {
  return (
    <svg className="h-[1.125rem] w-[1.125rem]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M4 7.5 12 13l8-5.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function TwitterIcon() {
  return (
    <svg className="h-[1.05rem] w-[1.05rem]" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.727-8.913L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z"
      />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg className="h-[1.125rem] w-[1.125rem]" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22 2H2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h20a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z"
      />
    </svg>
  )
}
