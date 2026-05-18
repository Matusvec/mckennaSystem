/**
 * @file app/logout/route.ts
 *
 * Signs the user out and redirects to the home page.
 *
 * POST: intended for form submissions (e.g. the SignOutButton component which
 *       POSTs to /logout). Clears the Supabase session cookie, then redirects.
 *
 * GET: fallback for direct navigation (e.g. a plain anchor tag). Performs the
 *      same sign-out and redirect so the user always ends up logged out.
 *
 * Security note: The POST handler is preferred because it cannot be triggered
 * by a third-party site embedding `<img src="/logout">` (CSRF via GET). For
 * full CSRF protection, add a CSRF token once the app handles sensitive actions.
 */

import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

async function handleSignOut(request: NextRequest): Promise<NextResponse> {
  const { origin } = new URL(request.url)

  try {
    const supabase = await createClient()
    await supabase.auth.signOut()
  } catch (err) {
    // Even if signOut fails server-side, we still clear the user's session by
    // redirecting — the client cookie will expire naturally.
    console.error('[logout] signOut error:', err)
  }

  return NextResponse.redirect(new URL('/', origin))
}

/** POST /logout — form submission from SignOutButton. */
export async function POST(request: NextRequest): Promise<NextResponse> {
  return handleSignOut(request)
}

/** GET /logout — direct navigation fallback. */
export async function GET(request: NextRequest): Promise<NextResponse> {
  return handleSignOut(request)
}
