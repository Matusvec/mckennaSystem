/**
 * @file components/layout/brand-mark.tsx
 *
 * UPBI Ignite brand wordmark — reused in SiteHeader and SiteFooter.
 *
 * Structure:
 *   "Ignite" — Fraunces display, navy-900 (or cream on dark bg)
 *   "Notre Dame · McKenna Center" — gold-700 eyebrow (ceremonial institutional label)
 *   Small amber accent dot between the wordmark and eyebrow
 *
 * @example
 * ```tsx
 * <BrandMark />                         // default (dark text, cream bg)
 * <BrandMark variant="light" />         // inverted for navy footer/dark bg
 * ```
 */

import * as React from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

interface BrandMarkProps {
  /**
   * `dark`  — navy wordmark on cream (header, light backgrounds)
   * `light` — cream wordmark on navy (footer, dark backgrounds)
   */
  variant?: 'dark' | 'light'
  /** Wrap the mark in a Link to the home page (default: true). */
  asLink?: boolean
  className?: string
}

/**
 * UPBI Ignite brand wordmark.
 * Gold eyebrow is deliberately restrained — institutional, not decorative.
 */
function BrandMark({ variant = 'dark', asLink = true, className }: BrandMarkProps) {
  const isLight = variant === 'light'

  const content = (
    <span className={cn('flex flex-col gap-px leading-none', className)}>
      {/* ND Gold institutional eyebrow — CEREMONIAL placement, per design rules */}
      <span
        className="text-2xs font-semibold uppercase"
        style={{
          color: isLight ? 'var(--color-gold-500)' : 'var(--color-gold-700)',
          letterSpacing: 'var(--tracking-eyebrow)',
          fontFamily: 'var(--font-sans)',
        }}
      >
        Notre Dame · McKenna Center
      </span>

      {/* Fraunces wordmark — authority, heritage */}
      <span
        className="font-display font-bold"
        style={{
          fontSize: '1.3125rem',
          color: isLight ? 'var(--color-navy-foreground)' : 'var(--color-navy-900)',
          letterSpacing: 'var(--tracking-display)',
          lineHeight: 1,
        }}
      >
        Ignite
      </span>
    </span>
  )

  if (asLink) {
    return (
      <Link
        href="/"
        className={cn(
          'inline-flex focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500 rounded-sm',
        )}
        aria-label="UPBI Ignite — home"
      >
        {content}
      </Link>
    )
  }

  return content
}

export { BrandMark }
