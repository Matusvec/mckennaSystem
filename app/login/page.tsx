/**
 * @file app/login/page.tsx
 *
 * Magic-link sign-in page — "Earned Authority" design.
 *
 * This is a Server Component. The interactive form is extracted into
 * `LoginForm` (Client Component) so we get server-side metadata + fonts
 * without blocking interactivity behind a JS bundle.
 *
 * Flow:
 *   email submitted → signInWithMagicLink server action
 *     → Supabase sends OTP email with link to /auth/callback
 *       → callback exchanges code for session → redirect to /dashboard
 */

import type { Metadata } from 'next'
import { LoginForm } from './login-form'

export const metadata: Metadata = {
  title: 'Sign in',
  description: 'Sign in to UPBI Ignite — the entrepreneur operating system.',
}

/** Coordinator / support contact — configure via env or fall back. */
const SUPPORT_EMAIL =
  process.env.NEXT_PUBLIC_SUPPORT_EMAIL ?? 'ignite@nd.edu'

export default function LoginPage() {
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
      {/* Card */}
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
        {/* ND Gold eyebrow — institutional, ceremonial use per design system */}
        <p
          aria-label="Notre Dame McKenna Center"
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

        {/* Fraunces display headline */}
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.75rem, 4vw, 2.25rem)',
            fontWeight: 700,
            lineHeight: 'var(--leading-heading)',
            letterSpacing: 'var(--tracking-display)',
            color: 'var(--color-navy-900)',
            marginBottom: '0.5rem',
          }}
        >
          Sign in to Ignite
        </h1>

        {/* Amber accent rule — the Earned Authority signature decoration */}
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

        {/* Body copy */}
        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.9375rem',
            color: 'var(--color-ink-secondary)',
            lineHeight: 'var(--leading-body)',
            marginBottom: '2rem',
          }}
        >
          Enter your email and we&apos;ll send you a secure, one-click sign-in
          link. No password required.
        </p>

        {/* Interactive login form (Client Component) */}
        <LoginForm />

        {/* Footer / support link */}
        <p
          style={{
            marginTop: '1.75rem',
            fontFamily: 'var(--font-sans)',
            fontSize: '0.8125rem',
            color: 'var(--color-muted)',
            textAlign: 'center',
          }}
        >
          Trouble signing in?{' '}
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            style={{
              color: 'var(--color-ink-secondary)',
              textDecoration: 'underline',
              textUnderlineOffset: '2px',
            }}
          >
            Contact your coordinator.
          </a>
        </p>
      </div>
    </main>
  )
}
