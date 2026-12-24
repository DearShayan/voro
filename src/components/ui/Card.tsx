import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  padding?: boolean
}

export function Card({ children, className, padding = true, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-lg border border-line bg-surface-raised',
        'transition-colors duration-theme',
        'dark:border-line-dark dark:bg-surface-dark-raised',
        padding && 'p-5',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
