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
          <path d="M6.2 14.2 L16 19 L16 26.2 L6.2 21.4 Z" fill={p.left} />
          <path d="M16 19 L25.8 14.2 L25.8 21.4 L16 26.2 Z" fill={p.right} />
          <path d="M16 5.4 L4.6 12.6 L16 18.2 Z" fill={p.left} />
          <path d="M16 5.4 L27.4 12.6 L16 18.2 Z" fill={p.top} />
          <path d="M16 5.4 L16 7.6" stroke={p.paper} strokeWidth="0.7" opacity="0.7" />
          <path d="M20.4 8.2 L22.5 9.3 L22.5 12.2 L20.4 11.1 Z" fill={p.left} />
          <path d="M22.5 9.3 L24.4 8.3 L24.4 11.2 L22.5 12.2 Z" fill={p.right} />
          <path d="M20.4 8.2 L22.5 9.3 L24.4 8.3 L22.3 7.2 Z" fill={p.paper} />
          <path d="M9 18.4 L12.8 20.3 L12.8 24.4 L9 22.5 Z" fill={p.mark} />
          <path d="M18.4 16.6 L22.6 14.5 L22.6 17.3 L18.4 19.4 Z" fill={p.paper} />
          <path d="M20.5 15.6 L20.5 18.3" stroke={p.ink} strokeWidth="0.45" opacity="0.45" />
        </>
      )}
    </IconShell>
  )
}

function AnimeIcon(props: IconProps) {
  return (
    <IconShell {...props}>
      {(p) => (
        <>
          <circle cx="17.2" cy="16.4" r="8" fill={p.left} />
          <circle cx="15.8" cy="15" r="8" fill={p.paper} />
          <path
            d="M8.4 14.2 C8.2 8.4 11.2 5.2 15.8 5 C20.6 4.8 23.6 8.2 23.4 13.6 C22.2 10.6 19.4 8.8 15.8 8.8 C12.2 8.8 9.6 10.8 8.4 14.2 Z"
            fill={p.ink}
          />
          <path d="M15.2 5.1 C15.8 2.2 18.6 2.6 17.6 5.4 C16.6 4.2 15.6 4.4 15.2 5.1 Z" fill={p.ink} />
          <ellipse cx="12.7" cy="15.6" rx="2.15" ry="2.6" fill={p.ink} />
          <ellipse cx="18.9" cy="15.6" rx="2.15" ry="2.6" fill={p.ink} />
          <circle cx="13.4" cy="14.7" r="0.75" fill="#fff" />
          <circle cx="19.6" cy="14.7" r="0.75" fill="#fff" />
          <path
            d="M14.3 19.3 Q15.8 20.4 17.4 19.3"
            fill="none"
            stroke={p.mark}
            strokeWidth="0.8"
            strokeLinecap="round"
          />
        </>
      )}
    </IconShell>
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
  discord: DiscordIcon,
  home: HomeIcon,
}
