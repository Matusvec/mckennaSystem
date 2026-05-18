/**
 * @file components/ui/badge.tsx
 *
 * Status pills / badge chips for the UPBI Ignite app.
 * CVA variants aligned to the Earned Authority palette.
 *
 * Variants:
 *   - `default`   — Cream pill with border. Neutral status.
 *   - `amber`     — Amber-100 bg + amber-700 text. Current step / active state.
 *   - `gold`      — ND Gold. CEREMONIAL — milestone badges only. See JSDoc.
 *   - `outline`   — Transparent bg, ink text, border.
 *   - `muted`     — Muted-bg / muted text. Inactive or secondary labels.
 *   - `success`   — Green tint. Completed steps, positive confirmations.
 *   - `destructive` — Red tint. Error or warning states.
 *
 * @example
 * ```tsx
 * <Badge>Planning</Badge>
 * <Badge variant="amber">Step 28</Badge>
 * // Ceremonial — ONLY for milestone completion:
 * <Badge variant="gold"><Award className="size-3" /> Stage 1 Complete</Badge>
 * ```
 */

import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  [
    'inline-flex items-center gap-1 rounded-sm px-2 py-0.5',
    'text-2xs font-semibold uppercase tracking-caps',
    'border border-transparent',
    'transition-colors duration-150',
  ],
  {
    variants: {
      variant: {
        /** Cream pill — neutral status. */
        default: 'bg-surface border-border text-ink-secondary',
        /**
         * ND Gold — CEREMONIAL ONLY.
         * Use exclusively for milestone badges, stage graduation, cohort ceremonies.
         * Overuse strips the badge of its celebratory weight.
         */
        gold: 'bg-gold-100 border-gold-600 text-navy-900 font-bold',
        /** Amber — current step, active state, in-progress. */
        amber: 'bg-amber-100 border-amber-300 text-amber-700',
        /** Outline — transparent, bordered. Low emphasis. */
        outline: 'border-border text-ink bg-transparent',
        /** Muted — inactive, secondary labels, placeholders. */
        muted: 'bg-muted-bg text-muted-foreground border-transparent',
        /** Success — completed, confirmed, positive. */
        success: 'bg-success-bg border-success-border text-success',
        /** Destructive — error, warning, blocked. */
        destructive: 'bg-destructive-bg border-destructive-border text-destructive',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

/**
 * Status pill badge.
 * @param variant - Visual variant (default: cream neutral).
 */
function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
