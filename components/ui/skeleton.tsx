/**
 * @file components/ui/skeleton.tsx
 *
 * Animated cream-pulse placeholder for loading states.
 * Uses a CSS animation so it respects prefers-reduced-motion via globals.css.
 *
 * @example
 * ```tsx
 * <Skeleton className="h-4 w-48" />
 * <Skeleton className="h-24 w-full rounded-lg" />
 * ```
 */

import * as React from 'react'
import { cn } from '@/lib/utils'

/**
 * Cream pulse skeleton — use during async data loads.
 * Sizing is fully controlled by className (no default size).
 */
function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'animate-pulse rounded bg-cream-300',
        className
      )}
      {...props}
    />
  )
}

export { Skeleton }
