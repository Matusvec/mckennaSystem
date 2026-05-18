/**
 * @file app/(authenticated)/layout.tsx
 *
 * Route Group layout for all authenticated surfaces.
 *
 * Every page nested under `app/(authenticated)/` (dashboard, steps, progress,
 * guide, etc.) inherits this layout. The `requireUser()` call gates the entire
 * group — unauthenticated visitors are redirected to /login before any page
 * component renders.
 *
 * The route group folder name `(authenticated)` uses parentheses so it is
 * invisible in the URL — `/dashboard` not `/(authenticated)/dashboard`.
 *
 * Placeholder nav: will be replaced by the full AppShell in the dashboard task.
 */

import { requireUser } from '@/lib/supabase/auth'
import { SignOutButton } from '@/components/auth/sign-out-button'

export default async function AuthenticatedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // requireUser() redirects to /login if the user is unauthenticated.
  // The redirect() Next.js throws means nothing below this line runs for
  // anonymous visitors.
  const user = await requireUser()

  return (
    <div
      style={{
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'var(--color-background)',
      }}
    >
      {/* Placeholder navigation — will be replaced by AppShell in Track D */}
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0.875rem 1.5rem',
          backgroundColor: 'var(--color-surface)',
          borderBottom: '1px solid var(--color-border-subtle)',
          boxShadow: 'var(--shadow-warm-xs)',
        }}
      >
        {/* Wordmark / brand anchor */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.25rem',
              fontWeight: 700,
              color: 'var(--color-navy-900)',
              letterSpacing: 'var(--tracking-display)',
            }}
          >
            Ignite
          </span>
          <span
            style={{
              display: 'inline-block',
              height: '1rem',
              width: '1px',
              backgroundColor: 'var(--color-border)',
            }}
            aria-hidden="true"
          />
          <span
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.75rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: 'var(--tracking-eyebrow)',
              color: 'var(--color-gold-700)',
            }}
          >
            Notre Dame
          </span>
        </div>

        {/* User info + sign-out */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {user.email && (
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.875rem',
                color: 'var(--color-muted)',
              }}
            >
              {user.email}
            </span>
          )}
          <SignOutButton />
        </div>
      </header>

      {/* Page content */}
      <main style={{ flex: 1 }}>{children}</main>
    </div>
  )
}
