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
 * `currentStep` is a placeholder (28) until Track D wires it to real user data.
 */

import { requireUser } from '@/lib/supabase/auth'
import { AppShell } from '@/components/layout/app-shell'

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
    <AppShell user={user} currentStep={28}>
      {children}
    </AppShell>
  )
}
