/**
 * @file lib/supabase/auth.ts
 *
 * Server-side auth helpers for use in Server Components, Server Actions,
 * and Route Handlers.
 *
 * All functions in this file run on the server only. Do not import in
 * Client Components.
 */

import { redirect } from 'next/navigation'
import type { User } from '@supabase/supabase-js'

import { createClient } from './server'

/**
 * Returns the currently authenticated Supabase User, or null if the request
 * is unauthenticated.
 *
 * Uses getUser() (not getSession()) to validate the token with the Supabase
 * Auth server on every call — this is the secure pattern; getSession() only
 * reads the local cookie without server-side validation.
 *
 * @example
 * ```ts
 * // app/profile/page.tsx
 * import { getUser } from '@/lib/supabase/auth'
 *
 * export default async function ProfilePage() {
 *   const user = await getUser()
 *   if (!user) return <p>Not signed in.</p>
 *   return <p>Hello {user.email}</p>
 * }
 * ```
 */
export async function getUser(): Promise<User | null> {
  // If Supabase isn't configured yet (no env vars), treat as unauthenticated
  // rather than crashing. Authenticated routes will bounce to /login, where
  // the user will see the login page (the action just won't work until env
  // is set — a clear "configure Supabase to continue" UX).
  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    return null
  }

  const supabase = await createClient()
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error) {
    // PGRST / auth errors are expected for anonymous visitors — not a bug.
    return null
  }

  return user
}

/**
 * Returns the currently authenticated User, redirecting to /login if the
 * request is unauthenticated.
 *
 * Use this in Server Components or Server Actions that require authentication.
 * The redirect() call throws internally (Next.js convention), so nothing after
 * requireUser() runs when the user is unauthenticated.
 *
 * @example
 * ```ts
 * // app/dashboard/page.tsx
 * import { requireUser } from '@/lib/supabase/auth'
 *
 * export default async function DashboardPage() {
 *   const user = await requireUser()
 *   return <p>Welcome, {user.email}</p>
 * }
 * ```
 */
export async function requireUser(): Promise<User> {
  const user = await getUser()

  if (!user) {
    redirect('/login')
  }

  return user
}

/**
 * Signs the current user out and redirects to the home page.
 *
 * Intended for use as a Server Action bound to a sign-out button.
 *
 * @example
 * ```tsx
 * // app/components/SignOutButton.tsx
 * import { signOut } from '@/lib/supabase/auth'
 *
 * export function SignOutButton() {
 *   return (
 *     <form action={signOut}>
 *       <button type="submit">Sign out</button>
 *     </form>
 *   )
 * }
 * ```
 */
export async function signOut(): Promise<never> {
  'use server'

  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/')
}
