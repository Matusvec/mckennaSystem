/**
 * @file components/ui/label.tsx
 *
 * Accessible form label wrapping Radix UI Label primitive.
 * Pairs with Input and other form controls.
 *
 * @example
 * ```tsx
 * <Label htmlFor="email">Email address</Label>
 * <Input id="email" type="email" />
 * ```
 */

import * as React from 'react'
import * as LabelPrimitive from '@radix-ui/react-label'
import { cn } from '@/lib/utils'

/**
 * Form label — Radix Label with Earned Authority typography.
 * Associates with a form control via `htmlFor`.
 */
function Label({
  className,
  ...props
}: React.ComponentProps<typeof LabelPrimitive.Root>) {
  return (
    <LabelPrimitive.Root
      className={cn(
        'block text-sm font-semibold text-ink leading-ui',
        'peer-disabled:cursor-not-allowed peer-disabled:opacity-50',
        className
      )}
      {...props}
    />
  )
}

export { Label }
