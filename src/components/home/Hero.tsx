import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { buttonClasses } from '../ui/Button'
import { site } from '../../data/site'
import {
  AnimeIcon,
  DartIcon,
  DiscordIcon,
  FlutterIcon,
  GitHubIcon,
  ReactIcon,
  TypeScriptIcon,
} from './OrbitIcons'

/** Landing hero visual */
const HERO_VISUAL = '/images/hero.jpg'

const fadeUp = {
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
}

const outerOrbit = [
  { title: 'Flutter', node: <FlutterIcon className="h-4 w-4" /> },
  { title: 'React', node: <ReactIcon className="h-4 w-4" /> },
  { title: 'TypeScript', node: <TypeScriptIcon className="h-3.5 w-3.5" /> },
  { title: 'GitHub', node: <GitHubIcon className="h-4 w-4" /> },
]

const innerOrbit = [
  { title: 'Anime', node: <AnimeIcon className="h-4 w-4" /> },
  { title: 'Discord', node: <DiscordIcon className="h-4 w-4" /> },
  { title: 'Projects', node: <ReactIcon className="h-4 w-4" /> },
  { title: 'Dart', node: <DartIcon className="h-4 w-4" /> },
]

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] scroll-mt-28 items-center justify-center overflow-hidden bg-surface pt-28 transition-colors duration-theme dark:bg-surface-dark"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-surface dark:bg-surface-dark"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-[10%] top-[18%] h-[28rem] w-[28rem] rounded-full bg-accent/[0.04] blur-3xl dark:bg-white/[0.03]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-[8%] bottom-[8%] h-[22rem] w-[22rem] rounded-full bg-accent/[0.03] blur-3xl dark:bg-white/[0.02]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-surface to-transparent dark:from-surface-dark"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-content items-center gap-12 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-16 xl:gap-20">
        <motion.div
          initial="initial"
          animate="animate"
          transition={{ staggerChildren: 0.1, delayChildren: 0.12 }}
          className="mx-auto w-full max-w-xl lg:mx-0 lg:justify-self-start"
        >
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 text-sm font-medium uppercase tracking-[0.22em] text-accent"
          >
            {site.fullName} · {site.role}
          </motion.p>

          <motion.h1
            variants={fadeUp}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[clamp(3rem,10vw,5.75rem)] font-medium leading-[0.95] tracking-[-0.04em] text-ink dark:text-white"
          >
            {site.name}
            <span className="text-accent">.</span>
          </motion.h1>

          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 h-px w-16 bg-accent"
            aria-hidden="true"
          />

          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-md text-balance text-lg leading-relaxed text-ink-muted dark:text-white/80 sm:text-xl"
          >
            A quiet corner for{' '}
            <span className="font-medium text-accent">building</span>,{' '}
            <span className="font-medium text-ink dark:text-white">watching</span>, and{' '}
            <span className="font-medium text-accent">shipping</span> — without the noise.
          </motion.p>

          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 font-display text-sm tracking-wide text-ink-faint"
          >
            {site.tagline}
          </motion.p>

          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <Link to="/projects" className={buttonClasses('primary', 'lg')}>
              View work
            </Link>
            <Link to="/#about" className={buttonClasses('secondary', 'lg')}>
              About me
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          className="relative mx-auto w-full max-w-md lg:max-w-none lg:justify-self-center"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative mx-auto aspect-square w-full max-w-[26rem] lg:max-w-[28rem]">
            {/* Static guide ring */}
            <div
              className="pointer-events-none absolute inset-[-6%] rounded-full border border-line dark:border-line-dark"
              aria-hidden="true"
            />

            {/* Outer orbit — Flutter, React, TS, GitHub */}
            <OrbitRing
              className="inset-[-14%]"
              spinClass="hero-orbit-slow"
              counterClass="hero-orbit-counter-slow"
              borderClass="border-dashed border-accent/25 dark:border-accent/30"
              items={outerOrbit}
            />

            {/* Inner orbit — Anime, Discord, Projects, Dart */}
            <OrbitRing
              className="inset-[-7%]"
              spinClass="hero-orbit"
              counterClass="hero-orbit-counter"
              borderClass="border-line dark:border-line-dark/65"
              items={innerOrbit}
            />

            <div className="relative h-full w-full overflow-hidden rounded-full border border-line bg-surface-muted shadow-[0_22px_48px_-24px_rgba(17,17,16,0.22)] dark:border-line-dark dark:bg-transparent dark:shadow-[0_28px_60px_-20px_rgba(226,168,86,0.18)]">
              <motion.img
                src={HERO_VISUAL}
                alt=""
                className="h-full w-full object-cover object-center"
                loading="eager"
                decoding="async"
                fetchPriority="high"
                initial={{ scale: 1.08 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>
        </motion.div>
      </div>

      <div
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-line to-transparent dark:via-line-dark"
        aria-hidden="true"
      />
    </section>
  )
}

function OrbitRing({
  className,
  spinClass,
  counterClass,
  borderClass,
  items,
}: {
  className: string
  spinClass: string
  counterClass: string
  borderClass: string
  items: { title: string; node: ReactNode }[]
}) {
  return (
    <div
      className={`pointer-events-none absolute ${className} ${spinClass}`}
      aria-hidden="true"
    >
      <div className={`h-full w-full rounded-full border ${borderClass}`} />
      {items.map((item, i) => {
        const angle = (360 / items.length) * i
        return (
          <div
            key={item.title}
            className="absolute left-1/2 top-1/2 h-full w-0"
            style={{ transform: `translate(-50%, -50%) rotate(${angle}deg)` }}
          >
            <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
              <div className={counterClass}>
                <span
                  title={item.title}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface-raised shadow-[0_1px_2px_rgba(26,25,23,0.06)] dark:border-line-dark dark:bg-surface-dark dark:shadow-[0_4px_14px_rgba(0,0,0,0.35)]"
                >
                  {item.node}
                </span>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
