import { useId, type ReactElement, type ReactNode } from 'react'
import type { PageIcon } from '../../data/nav'
import { cn } from '../../lib/cn'

interface IconProps {
  className?: string
  active?: boolean
}

interface Palette {
  top: string
  left: string
  right: string
  mark: string
  paper: string
  ink: string
  shade: string
  spec: string
}

/** Page-rail icons. Home stays the Voro house; the rest match their page. */
export function PageIcon3D({
  name,
  className,
  active,
}: IconProps & { name: PageIcon }) {
  const Comp = icons[name]
  return <Comp className={className} active={active} />
}

function IconShell({
  className,
  active,
  children,
}: IconProps & { children: (palette: Palette) => ReactNode }) {
  const uid = useId().replace(/:/g, '')
  const top = `faceTop-${uid}`
  const left = `faceLeft-${uid}`
  const right = `faceRight-${uid}`

  const palette: Palette = {
    top: `url(#${top})`,
    left: `url(#${left})`,
    right: `url(#${right})`,
    mark: active ? '#e8fffc' : '#2ec4b6',
    paper: active ? '#c7f5ef' : '#f3f9fa',
    ink: active ? '#0f4a44' : '#1a2a30',
    shade: active ? 'rgba(20,80,90,0.3)' : 'rgba(6,16,21,0.18)',
    spec: `url(#spec-${uid})`,
  }

  return (
    <svg
      viewBox="0 0 32 32"
      className={cn(
        'h-8 w-8 shrink-0 drop-shadow-[0_3px_4px_rgba(26,25,23,0.16)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110 dark:drop-shadow-[0_4px_8px_rgba(0,0,0,0.45)]',
        active && 'scale-110',
        className,
      )}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={top} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={active ? '#9aefe6' : '#dce8eb'} />
          <stop offset="55%" stopColor={active ? '#4fd6c8' : '#a8b8be'} />
          <stop offset="100%" stopColor={active ? '#2ec4b6' : '#7a8d94'} />
        </linearGradient>
        <linearGradient id={left} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={active ? '#2ec4b6' : '#5f727a'} />
          <stop offset="100%" stopColor={active ? '#176f66' : '#2a383e'} />
        </linearGradient>
        <linearGradient id={right} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={active ? '#45d4c6' : '#b4c4ca'} />
          <stop offset="100%" stopColor={active ? '#1f9589' : '#556870'} />
        </linearGradient>
        <radialGradient id={`spec-${uid}`} cx="35%" cy="28%" r="55%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={active ? 0.55 : 0.35} />
          <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx="16" cy="28.2" rx="9" ry="1.7" fill={palette.shade} />
      {children(palette)}
    </svg>
  )
}

function HomeIcon(props: IconProps) {
  return (
    <IconShell {...props}>
      {(p) => (
        <>
          <path d="M5 21.2 L16 26.6 L27 21.2 L16 15.8 Z" fill={p.left} opacity="0.95" />
          <path d="M8.2 16.8 L8.2 23.6 L16 27.4 L16 19.8 Z" fill={p.left} />
          <path d="M16 19.8 L16 27.4 L23.8 23.6 L23.8 16.8 Z" fill={p.right} />
          <path d="M16 6.4 L6.8 13.2 L16 18.2 L25.2 13.2 Z" fill={p.top} />
          <path d="M16 6.4 L11.8 9 L16 11.2 L20.2 9 Z" fill={p.paper} opacity="0.85" />
          <path d="M13.2 9.2 L13.2 14.4 L16 16 L18.8 14.4 L18.8 9.2 L16 7.6 Z" fill={p.top} />
          <path d="M13.2 11 L16 12.4 L18.8 11 L16 9.6 Z" fill={p.paper} opacity="0.9" />
          <path d="M14.2 12.2 L14.2 15.4 L16 16.4 L17.8 15.4 L17.8 12.2 Z" fill={p.mark} opacity="0.92" />
          <path d="M19.4 8.4 L21.2 9.4 L21.2 12.2 L19.4 11.2 Z" fill={p.left} />
          <path d="M21.2 9.4 L22.8 8.5 L22.8 11.3 L21.2 12.2 Z" fill={p.right} />
          <path d="M19.4 8.4 L21.2 9.4 L22.8 8.5 L21 7.5 Z" fill={p.paper} />
          <path
            d="M20.2 9.6 L20.2 11.4"
            stroke={p.ink}
            strokeWidth="0.35"
            strokeLinecap="round"
            opacity="0.35"
          />
          <circle cx="21.8" cy="6.8" r="0.55" fill={p.mark} />
          <path
            d="M21.8 5.8 L21.8 6.2 M21.4 6.8 L22.2 6.8"
            stroke={p.mark}
            strokeWidth="0.45"
            strokeLinecap="round"
          />
          <ellipse cx="16" cy="12.8" rx="5.2" ry="3.2" fill={p.spec} />
        </>
      )}
    </IconShell>
  )
}

function AnimeIcon({ className, active }: IconProps) {
  return (
    <img
      src="/icons/anime-sakura.png"
      alt=""
      aria-hidden="true"
      className={cn(
        'h-8 w-8 shrink-0 object-contain transition-transform duration-300',
        'drop-shadow-[0_2px_6px_rgba(236,72,153,0.35)]',
        'group-hover:-translate-y-0.5 group-hover:scale-110',
        active && 'scale-110',
        className,
      )}
    />
  )
}

function ProjectsIcon(props: IconProps) {
  return (
    <IconShell {...props}>
      {(p) => (
        <>
          <path d="M8.4 11.4 H15.2 L17.2 13.6 H26.4 V25.4 H8.4 Z" fill={p.left} />
          <path d="M6.2 9.2 H13.2 L15.2 11.4 H24.2 V23.2 H6.2 Z" fill={p.top} />
          <path
            d="M10.6 16.2 L8.4 17.6 L10.6 19"
            fill="none"
            stroke={p.mark}
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M13.4 15.2 L15.6 20"
            fill="none"
            stroke={p.mark}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M18.4 16.2 L20.6 17.6 L18.4 19"
            fill="none"
            stroke={p.mark}
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}
    </IconShell>
  )
}

function MusicIcon({ className, active }: IconProps) {
  const shineId = `musicShine-${useId().replace(/:/g, '')}`
  return (
    <svg
      viewBox="0 0 32 32"
      className={cn(
        'h-8 w-8 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110',
        'drop-shadow-[0_3px_6px_rgba(29,185,84,0.35)]',
        active && 'scale-110',
        className,
      )}
      aria-hidden="true"
    >
      <circle cx="16" cy="16" r="15" fill={active ? '#1ed760' : '#1DB954'} />
      <circle cx="16" cy="16" r="15" fill={`url(#${shineId})`} opacity="0.35" />
      <path
        fill="#0d2818"
        d="M21.2 10.2v9.3c0 1.45-1.25 2.65-2.78 2.65-1.53 0-2.42-1.2-2.42-2.65s.89-2.62 2.42-2.62c.52 0 1 .15 1.38.4v-5.6l-6.6 2v7.4c0 1.45-1.25 2.65-2.78 2.65-1.53 0-2.78-1.2-2.78-2.65s1.25-2.65 2.78-2.65c.52 0 1 .12 1.45.35v-9.1l7.33-2.38z"
      />
      <defs>
        <radialGradient id={shineId} cx="30%" cy="25%" r="65%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  )
}

function DiscordIcon(props: IconProps) {
  return (
    <IconShell {...props}>
      {() => (
        <image href="/icons/discord.svg" x="5.5" y="6.6" width="21" height="21" />
      )}
    </IconShell>
  )
}

const icons: Record<PageIcon, (props: IconProps) => ReactElement> = {
  anime: AnimeIcon,
  projects: ProjectsIcon,
  music: MusicIcon,
  discord: DiscordIcon,
  home: HomeIcon,
}
