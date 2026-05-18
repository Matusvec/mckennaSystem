/**
 * @file components/ui/input.tsx
 *
 * Text input with Earned Authority warm styling.
 * Focus ring: amber-500 outline (matches globals.css :focus-visible rule).
 * Background: cream-50 surface. Border: border-border warm.
 *
 * @example
 * ```tsx
 * <Input type="email" placeholder="your@email.com" />
 * <Input type="text" disabled value="Read-only field" />
 * ```
 */

import * as React from 'react'
import { cn } from '@/lib/utils'

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>

/**
 * Warm-styled text input.
 *
 * Focus ring is provided by the global :focus-visible rule in globals.css (amber).
 * The border shifts to border-strong on hover for discoverability.
 */
const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        ref={ref}
        className={cn(
          'flex h-10 w-full rounded px-3 py-2',
          'bg-surface border border-border',
          'text-sm text-ink placeholder:text-muted-foreground',
          'font-sans leading-ui',
          'transition-colors duration-150',
          'hover:border-border-strong',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500',
          'disabled:cursor-not-allowed disabled:opacity-50',
          'file:border-0 file:bg-transparent file:text-sm file:font-semibold',
          className
        )}
        {...props}
      />
    )
  }
)
Input.displayName = 'Input'

export { Input }
