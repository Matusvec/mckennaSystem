/**
 * @file components/ui/sonner.tsx
 *
 * Sonner Toaster configured with the Earned Authority palette.
 * Mount once in app/layout.tsx; use `toast()` from 'sonner' anywhere site-wide.
 *
 * @example
 * ```tsx
 * // app/layout.tsx
 * import { Toaster } from '@/components/ui/sonner'
 * <body><Toaster /></body>
 *
 * // any component:
 * import { toast } from 'sonner'
 * toast.success('Step 28 complete!')
 * toast.error('Something went wrong.')
 * ```
 */

'use client'

import { Toaster as SonnerToaster } from 'sonner'

/**
 * Site-wide toast provider. Place at the end of the root layout body.
 * Uses the Earned Authority warm palette: cream backgrounds, amber accent,
 * navy text, warm shadows.
 */
function Toaster() {
  return (
    <SonnerToaster
      position="bottom-right"
      toastOptions={{
        style: {
          background: 'var(--color-surface-raised)',
          color: 'var(--color-ink)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius)',
          boxShadow: 'var(--shadow-warm-lg)',
          fontFamily: 'var(--font-sans)',
          fontSize: '0.875rem',
        },
        classNames: {
          toast: 'font-sans',
          title: 'font-semibold text-ink',
          description: 'text-muted-foreground',
          actionButton: 'bg-accent text-white font-semibold',
          cancelButton: 'bg-cream-200 text-ink-secondary',
          success: 'border-l-4 border-l-success',
          error: 'border-l-4 border-l-destructive',
          info: 'border-l-4 border-l-navy-600',
          warning: 'border-l-4 border-l-amber-500',
        },
      }}
    />
  )
}

export { Toaster }
