import { cn } from '../../lib/cn'

interface SkeletonProps {
  className?: string
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        'animate-pulse rounded-md bg-surface-muted dark:bg-surface-dark-muted',
        className,
      )}
      aria-hidden="true"
    />
  )
}

export function AnimeCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-lg border border-line dark:border-line-dark">
      <Skeleton className="aspect-[2/3] w-full rounded-none" />
      <div className="space-y-2 p-3">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
      </div>
    </div>
  )
}

export function ProjectCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-lg border border-line dark:border-line-dark">
      <Skeleton className="h-[4.75rem] w-full rounded-none" />
      <div className="space-y-2 p-3">
        <div className="flex justify-between gap-2">
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-5 w-10 shrink-0" />
        </div>
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-5/6" />
        <div className="flex gap-1.5 pt-1">
          <Skeleton className="h-5 w-14" />
          <Skeleton className="h-5 w-12" />
          <Skeleton className="h-5 w-16" />
        </div>
      </div>
    </div>
  )
}
