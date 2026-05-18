/**
 * @file app/(authenticated)/dashboard/page.tsx
 *
 * Dashboard placeholder — this page lives inside the `(authenticated)` route
 * group and is therefore protected by the group layout's `requireUser()` gate.
 *
 * The real dashboard UI ships in Track D (Entrepreneur Operating System).
 * This placeholder exists so that:
 *   1. `/dashboard` is a valid redirect target after magic-link sign-in.
 *   2. The typedRoutes plugin can resolve `redirect('/dashboard')` in auth.ts.
 *   3. Developers can verify the auth gate works end-to-end.
 */

import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Dashboard',
}

export default function DashboardPage() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '4rem 1.5rem',
        textAlign: 'center',
      }}
    >
      <h1
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
          fontWeight: 700,
          lineHeight: 'var(--leading-heading)',
          letterSpacing: 'var(--tracking-display)',
          color: 'var(--color-navy-900)',
          marginBottom: '1rem',
        }}
      >
        Dashboard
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

      <p
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '1rem',
          color: 'var(--color-ink-secondary)',
          lineHeight: 'var(--leading-body)',
          maxWidth: '40ch',
        }}
      >
        Real dashboard ships in the next task (Track D — Entrepreneur Operating
        System). You&apos;re authenticated — the gate works.
      </p>
    </div>
  )
}
