'use client'

/**
 * @file components/ui/button.tsx
 *
 * Earned Authority button — CVA variants styled to the UPBI Ignite palette.
 *
 * Variants:
 *   - `default`      — Amber-500 primary CTA (always amber, never gold for CTAs).
 *   - `secondary`    — Navy-900 filled button for secondary actions.
 *   - `outline`      — Cream surface with border; navy text. General secondary use.
 *   - `ghost`        — Transparent, ink text. For low-emphasis inline actions.
 *   - `link`         — Underlined, no background. Inline text CTAs.
 *   - `destructive`  — Terra-cotta red. Confirm-before-using destructive actions.
 *   - `ceremonial`   — ND Gold. USE ONLY for milestone celebration moments
 *                      (stage completions, cohort graduations). Never for general UI.
 *
 * Sizes: `sm`, `default`, `lg`, `icon`.
 *
 * Supports `asChild` via Radix Slot for composition (e.g., wrapping a Next.js
 * Link inside a button-styled element without extra DOM nodes).
 *
 * @example
 * ```tsx
 * <Button>Get Started</Button>
 * <Button variant="secondary" size="sm">Save Draft</Button>
 * <Button variant="ghost" size="icon" aria-label="Open menu"><Menu /></Button>
 * <Button asChild><Link href="/apply">Apply Now</Link></Button>
 * // Ceremonial — ONLY for milestone completion screens:
 * <Button variant="ceremonial"><Award /> Stage 1 Complete</Button>
 * ```
 */

import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  // Base — shared across all variants
  [
    'inline-flex items-center justify-center gap-2 whitespace-nowrap',
    'font-sans font-semibold text-sm leading-none',
    'rounded transition-colors duration-150 ease-out',
    'focus-visible:outline-2 focus-visible:outline-offset-2',
    'disabled:pointer-events-none disabled:opacity-50',
    '[&_svg]:size-4 [&_svg]:shrink-0',
  ],
  {
    variants: {
      variant: {
        /** Amber-500 primary CTA — warm, kinetic, highest affordance. */
        default: [
          'bg-amber-500 text-white',
          'hover:bg-amber-600 active:bg-amber-700',
          'focus-visible:outline-amber-500',
        ],
        /** Navy-900 filled — secondary weight, strong authority. */
        secondary: [
          'bg-navy-900 text-white',
          'hover:bg-navy-800 active:bg-navy-700',
          'focus-visible:outline-navy-900',
        ],
        /** Cream surface with border — low-emphasis secondary. */
        outline: [
          'border border-border bg-surface text-ink',
          'hover:bg-cream-200 active:bg-cream-300',
          'focus-visible:outline-amber-500',
        ],
        /** No background, ink text — lowest visual weight. */
        ghost: [
          'bg-transparent text-ink',
          'hover:bg-cream-200 active:bg-cream-300',
          'focus-visible:outline-amber-500',
        ],
        /** Underlined inline text link. */
        link: [
          'bg-transparent text-navy-900 underline-offset-4',
          'hover:underline hover:text-navy-800',
          'focus-visible:outline-amber-500',
          'h-auto px-0 py-0',
        ],
        /** Terra-cotta destructive actions. */
        destructive: [
          'bg-destructive text-white',
          'hover:opacity-90 active:opacity-80',
          'focus-visible:outline-destructive',
        ],
        /**
         * ND Gold — CEREMONIAL ONLY.
         * Use exclusively for milestone completion badges, stage graduation
         * screens, and cohort celebration moments. Never for everyday UI.
         * If you are reaching for this variant in a routine component, pick
         * `default` (amber) instead.
         */
        ceremonial: [
          'bg-gold-600 text-navy-900 font-bold',
          'hover:bg-gold-500 active:bg-gold-700',
          'focus-visible:outline-gold-600',
        ],
      },
      size: {
        sm: 'h-8 px-3 text-xs rounded-sm',
        default: 'h-10 px-5 py-2',
        lg: 'h-12 px-7 text-base',
        icon: 'h-10 w-10 p-0',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /**
   * When true, the Button renders its child as the root element (via Radix Slot).
   * Use this to wrap a Next.js Link in button styles without extra DOM nodes.
   */
  asChild?: boolean
}

/**
 * Earned Authority button component.
 *
 * @param variant - Visual variant (default: amber primary CTA).
 * @param size    - Button size (default: medium).
 * @param asChild - Render the first child as the root element (Radix asChild).
 */
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button, buttonVariants }
