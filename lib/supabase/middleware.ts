/**
 * @file lib/supabase/middleware.ts
 *
 * Supabase session refresh helper for use in the root middleware.ts.
 *
 * This helper must be called from middleware on every request so that the
 * Supabase session cookie is refreshed before Server Components read it.
 * Without this, auth tokens expire and the user appears logged out even
 * though they have a valid refresh token.
 *
 * The function bridges the NextRequest/NextResponse cookie API to the
 * @supabase/ssr createServerClient interface.
 */

import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

import type { Database } from './types'

/**
 * Refreshes the Supabase session cookie and returns the (possibly mutated)
 * NextResponse. Call this at the top of every middleware handler.
 *
 * The response returned from this function MUST be passed through to the
 * browser — do not create a new NextResponse after calling this, or the
 * updated Set-Cookie headers will be lost.
 *
 * @param request - The incoming NextRequest from middleware.
 * @returns An object containing the (optionally refreshed) NextResponse and
 *          the Supabase client for optional in-middleware queries.
 *
 * @example
 * ```ts
 * // middleware.ts
 * import { updateSession } from '@/lib/supabase/middleware'
 *
 * export async function middleware(request: NextRequest) {
 *   const { response } = await updateSession(request)
 *   return response
 * }
 * ```
 */
export async function updateSession(request: NextRequest) {
  // Start with a passthrough response; we may attach Set-Cookie headers.
  let response = NextResponse.next({ request })

  // Until Supabase is provisioned, the env vars are absent. Don't crash the
  // proxy on every request — just pass through. Auth-gated routes will still
  // bounce to /login via requireUser() on the page.
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !anon) {
    return { response, supabase: null, user: null }
  }

  const supabase = createServerClient<Database>(
    url,
    anon,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          // First apply to the request so Server Components see the new values.
          cookiesToSet.forEach(({ name, value }) => {
            request.cookies.set(name, value)
          })
          // Rebuild the response with the mutated request, then stamp cookies.
          response = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) => {
            response.cookies.set(name, value, options)
          })
        },
      },
    },
  )

  // Calling getUser() triggers a token refresh if the access token is expired.
  // The refreshed token is written back via the setAll callback above.
  // IMPORTANT: always use getUser() here, never getSession() — getSession()
  // only reads the local cookie without validating with the Supabase server.
  const {
    data: { user },
  } = await supabase.auth.getUser()

  return { response, supabase, user }
}
