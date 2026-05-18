/**
 * @file app/auth/auth-code-error/page.tsx
 *
 * Shown when the Supabase magic-link callback fails — e.g. the link was
 * already used, expired, or the code is missing. Styled with the Earned
 * Authority design language to keep the experience on-brand even in failure.
 */

import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: "Couldn't sign you in",
}

export default function AuthCodeErrorPage() {
  return (
    <main
      style={{
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem 1.5rem',
        backgroundColor: 'var(--color-background)',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '440px',
          backgroundColor: 'var(--color-surface)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--color-border-subtle)',
          boxShadow: 'var(--shadow-warm-lg)',
          padding: 'clamp(1.75rem, 5vw, 2.5rem)',
        }}
      >
        {/* Eyebrow */}
        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.75rem',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: 'var(--tracking-eyebrow)',
            color: 'var(--color-gold-700)',
            marginBottom: '1rem',
          }}
        >
          Notre Dame · McKenna Center
        </p>

        {/* Headline */}
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.5rem, 4vw, 2rem)',
            fontWeight: 700,
            lineHeight: 'var(--leading-heading)',
            letterSpacing: 'var(--tracking-display)',
            color: 'var(--color-navy-900)',
            marginBottom: '0.5rem',
          }}
        >
          Couldn&apos;t sign you in
        </h1>

        {/* Amber accent rule */}
        <div
          aria-hidden="true"
          style={{
            height: '3px',
            width: '2.75rem',
            borderRadius: '9999px',
            backgroundColor: 'var(--color-accent-rule)',
            marginBottom: '1.5rem',
          }}
        />

        {/* Error explanation */}
        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.9375rem',
            color: 'var(--color-ink-secondary)',
            lineHeight: 'var(--leading-body)',
            marginBottom: '1.5rem',
          }}
        >
          The sign-in link may have expired, already been used, or the URL was
          incomplete. Links are valid for 1 hour and can only be clicked once.
        </p>

        {/* Back to login CTA — amber primary */}
        <Link
          href="/login"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            padding: '0.8125rem 1.5rem',
            borderRadius: 'var(--radius)',
            backgroundColor: 'var(--color-accent)',
            color: 'var(--color-accent-foreground)',
            fontFamily: 'var(--font-sans)',
            fontSize: '1rem',
            fontWeight: 600,
            textDecoration: 'none',
            boxShadow: 'var(--shadow-warm-sm)',
          }}
        >
          Back to sign in
        </Link>
      </div>
    </main>
  )
}
