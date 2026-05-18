/**
 * @file app/auth/callback/route.ts
 *
 * Handles the Supabase Auth magic-link callback.
 *
 * Supabase redirects the user here after they click the email link:
 *   https://<site>/auth/callback?code=<pkce-code>
 *
 * This route:
 *   1. Reads the `code` query parameter.
 *   2. Exchanges it for a Supabase session (PKCE flow).
 *   3. Redirects to `?next=` if present and safe (same-origin path only).
 *   4. Falls back to `/dashboard` on success.
 *   5. Redirects to `/login?error=callback_failed` on any error.
 */

import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

/**
 * Returns true if `path` is a safe same-origin redirect target.
 * Prevents open-redirect attacks by only allowing absolute paths starting
 * with `/` that don't start with `//` (which browsers treat as protocol-relative).
 */
function isSafeRedirectPath(path: string): boolean {
  return (
    typeof path === 'string' &&
    path.startsWith('/') &&
    !path.startsWith('//')
  )
}

/**
 * GET /auth/callback
 *
 * Exchanges the Supabase PKCE code for a session and redirects the user.
 */
export async function GET(request: NextRequest): Promise<NextResponse> {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  const next = searchParams.get('next') ?? ''

  // Derive the post-login destination.
  const redirectTo = isSafeRedirectPath(next) ? next : '/dashboard'

  // If no code is present the link is malformed or already consumed.
  if (!code) {
    return NextResponse.redirect(
      new URL('/login?error=callback_failed', origin),
    )
  }

  try {
    const supabase = await createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)

    if (error) {
      console.error('[auth/callback] exchangeCodeForSession error:', error.message)
      return NextResponse.redirect(
        new URL('/login?error=callback_failed', origin),
      )
    }

    // Session established — redirect to the intended destination.
    return NextResponse.redirect(new URL(redirectTo, origin))
  } catch (err) {
    console.error('[auth/callback] unexpected error:', err)
    return NextResponse.redirect(
      new URL('/login?error=callback_failed', origin),
    )
  }
}
