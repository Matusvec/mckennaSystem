/**
 * @file proxy.ts
 *
 * Next.js 16 proxy file (replaces middleware.ts from Next.js 15 and earlier).
 * Runs on the Edge Runtime before every matched request. Delegates session
 * refresh to lib/supabase/middleware.ts.
 *
 * Auth gating strategy (Track D):
 *   - The proxy only refreshes the Supabase session cookie — it does NOT
 *     redirect unauthenticated users. This means /login, /auth/callback,
 *     /auth/auth-code-error, and /logout are always reachable, even without a
 *     session.
 *   - Route protection is handled by `requireUser()` called inside the
 *     `app/(authenticated)/layout.tsx` route group layout. Every page under
 *     that group is gated at the layout level.
 *
 * This separation keeps the proxy simple (session refresh only) and makes
 * the auth gate explicit in code rather than a regex in this file.
 *
 * Next.js 16 docs: https://nextjs.org/docs/messages/middleware-to-proxy
 */

import type { NextRequest } from 'next/server'

import { updateSession } from '@/lib/supabase/middleware'

export async function proxy(request: NextRequest) {
  const { response } = await updateSession(request)
  return response
}

export const config = {
  matcher: [
    /*
     * Match all request paths EXCEPT:
     *   - _next/static  (static files)
     *   - _next/image   (image optimisation)
     *   - favicon.ico   (browser favicon)
     *   - public assets: .svg .png .jpg .jpeg .gif .webp .ico .woff .woff2
     *   - /design/*     (design system static showcase)
     *
     * Using the negative-lookahead pattern recommended by the Supabase docs
     * so that static files never hit the Edge function.
     */
    '/((?!_next/static|_next/image|favicon\\.ico|design/|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|woff2?)$).*)',
  ],
}
