import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
}

const variantClasses: Record<Variant, string> = {
  primary: cn(
    'border-transparent bg-ink text-surface',
    'shadow-[0_2px_10px_rgba(0,0,0,0.14)]',
    'hover:-translate-y-0.5 hover:bg-ink/90 hover:shadow-[0_8px_22px_rgba(0,0,0,0.2)]',
    'dark:bg-white dark:text-black dark:shadow-[0_2px_12px_rgba(255,255,255,0.12)]',
    'dark:hover:bg-white/90 dark:hover:shadow-[0_8px_24px_rgba(255,255,255,0.18)]',
  ),
  secondary: cn(
    'border-line bg-surface-raised/90 text-ink backdrop-blur-md',
    'shadow-[0_1px_3px_rgba(0,0,0,0.06)]',
    'hover:-translate-y-0.5 hover:border-line-strong hover:bg-surface-muted/80',
    'dark:border-white/[0.1] dark:bg-[#1c1c21]/90 dark:text-white',
    'dark:shadow-[0_2px_10px_rgba(0,0,0,0.45)]',
    'dark:hover:border-white/[0.18] dark:hover:bg-[#25252b]',
  ),
  ghost: cn(
    'border-transparent bg-transparent text-accent',
    'hover:bg-accent/10 hover:text-accent-hover',
    'dark:text-accent dark:hover:bg-accent/15',
  ),
}

const sizeClasses: Record<Size, string> = {
  sm: 'h-8 px-3.5 text-xs',
  md: 'h-10 px-4 text-sm',
  lg: 'h-11 px-6 text-sm sm:text-base',
}

/** Shared styles for `<button>` and link-styled CTAs. */
export function buttonClasses(
  variant: Variant = 'primary',
  size: Size = 'md',
  className?: string,
): string {
  return cn(
    'inline-flex select-none items-center justify-center gap-2 rounded-full border font-medium tracking-[-0.01em]',
    'transition-all duration-200 ease-out active:translate-y-0 active:scale-[0.97]',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface dark:focus-visible:ring-offset-surface-dark',
    'disabled:pointer-events-none disabled:opacity-50',
    variantClasses[variant],
    sizeClasses[size],
    className,
  )
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    { className, variant = 'primary', size = 'md', type = 'button', ...props },
    ref,
  ) {
    return (
      <button
        ref={ref}
        type={type}
        className={buttonClasses(variant, size, className)}
        {...props}
      />
    )
  },
)
