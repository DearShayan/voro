import { NavLink as RouterNavLink, type NavLinkProps } from 'react-router-dom'
import { cn } from '../../lib/cn'

interface AppNavLinkProps extends Omit<NavLinkProps, 'className'> {
  className?: string
  onNavigate?: () => void
}

export function NavLink({ className, onNavigate, ...props }: AppNavLinkProps) {
  return (
    <RouterNavLink
      {...props}
      onClick={(event) => {
        props.onClick?.(event)
        onNavigate?.()
      }}
      className={({ isActive }) =>
        cn(
          'rounded-md px-3 py-2 text-sm font-medium transition-colors duration-theme',
          isActive
            ? 'text-ink dark:text-ink-inverse'
            : 'text-ink-muted hover:text-ink dark:text-ink-faint dark:hover:text-ink-inverse',
          isActive && 'bg-surface-muted dark:bg-surface-dark-muted',
          className,
        )
      }
    />
  )
}
