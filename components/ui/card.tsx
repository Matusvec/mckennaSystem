/**
 * @file components/ui/card.tsx
 *
 * Warm-surface card components — the core layout unit for the dashboard and
 * public site. Cream-50 background, subtle warm shadow, border-border border,
 * rounded-lg (16px) radius.
 *
 * Sub-components follow shadcn/ui naming convention:
 *   Card            — outer container
 *   CardHeader      — top section (title + description row)
 *   CardTitle       — Fraunces display heading inside the card
 *   CardDescription — muted secondary copy beneath the title
 *   CardContent     — main body area (padded)
 *   CardFooter      — bottom row (typically actions)
 *
 * @example
 * ```tsx
 * <Card>
 *   <CardHeader>
 *     <CardTitle>Stage 1 Complete</CardTitle>
 *     <CardDescription>You've finished the Planning phase.</CardDescription>
 *   </CardHeader>
 *   <CardContent>…</CardContent>
 *   <CardFooter>
 *     <Button>Continue to Launch</Button>
 *   </CardFooter>
 * </Card>
 * ```
 */

import * as React from 'react'
import { cn } from '@/lib/utils'

/**
 * Card — outer container with warm cream surface and shadow.
 */
function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'bg-surface border border-border rounded-lg shadow-warm-sm',
        className
      )}
      {...props}
    />
  )
}

/**
 * CardHeader — top padding section that houses CardTitle + CardDescription.
 */
function CardHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('flex flex-col gap-1.5 p-6', className)}
      {...props}
    />
  )
}

/**
 * CardTitle — Fraunces serif heading. Authority within the card context.
 */
function CardTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn(
        'font-display text-xl font-semibold text-navy-900 leading-heading tracking-display-wide',
        className
      )}
      {...props}
    />
  )
}

/**
 * CardDescription — muted secondary copy beneath the card title.
 */
function CardDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn('text-sm text-muted-foreground leading-body', className)}
      {...props}
    />
  )
}

/**
 * CardContent — main body of the card with horizontal padding.
 */
function CardContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('px-6 pb-6', className)}
      {...props}
    />
  )
}

/**
 * CardFooter — bottom section typically containing action buttons.
 */
function CardFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('flex items-center px-6 pb-6 pt-0 gap-3', className)}
      {...props}
    />
  )
}

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter }
