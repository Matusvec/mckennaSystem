/**
 * @file components/ui/tabs.tsx
 *
 * Radix UI Tabs wrapper — Earned Authority palette.
 * Active tab has an amber bottom border indicator; inactive tabs are muted.
 *
 * @example
 * ```tsx
 * <Tabs defaultValue="overview">
 *   <TabsList>
 *     <TabsTrigger value="overview">Overview</TabsTrigger>
 *     <TabsTrigger value="steps">Steps</TabsTrigger>
 *   </TabsList>
 *   <TabsContent value="overview">…</TabsContent>
 *   <TabsContent value="steps">…</TabsContent>
 * </Tabs>
 * ```
 */

'use client'

import * as React from 'react'
import * as TabsPrimitive from '@radix-ui/react-tabs'
import { cn } from '@/lib/utils'

/** Root Tabs container — controls which panel is visible. */
function Tabs({ ...props }: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return <TabsPrimitive.Root {...props} />
}

/**
 * TabsList — horizontal row of tab triggers.
 * Cream-200 inset background with rounded container.
 */
function TabsList({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List>) {
  return (
    <TabsPrimitive.List
      className={cn(
        'inline-flex items-center gap-1 rounded bg-cream-200 p-1',
        className
      )}
      {...props}
    />
  )
}

/**
 * TabsTrigger — individual tab button.
 * Active state: amber bottom accent bar + elevated background.
 */
function TabsTrigger({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      className={cn(
        'inline-flex items-center justify-center px-4 py-1.5',
        'rounded text-sm font-semibold font-sans leading-ui',
        'text-muted-foreground',
        'transition-all duration-150',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500',
        'disabled:pointer-events-none disabled:opacity-50',
        'data-[state=active]:bg-surface data-[state=active]:text-ink data-[state=active]:shadow-warm-sm',
        className
      )}
      {...props}
    />
  )
}

/** TabsContent — panel shown when corresponding trigger is active. */
function TabsContent({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      className={cn(
        'mt-4',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500',
        className
      )}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent }
