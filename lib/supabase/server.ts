/**
 * @file lib/supabase/server.ts
 *
 * Server-side Supabase client for use in:
 *   - Server Components
 *   - Server Actions
 *   - Route Handlers
 *
 * Uses @supabase/ssr createServerClient with the cookies() adapter from
 * next/headers. In Next.js 16, cookies() is async — we await it before
 * constructing the client.
 *
 * Do NOT import this file in Client Components — use lib/supabase/client.ts.
 */

import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

import type { Database } from './types'

/**
 * Returns the NEXT_PUBLIC_SUPABASE_URL env var, throwing a clear error at
 * runtime if it's missing. Safe to call at module evaluation time because
 * the throw only fires when the function is actually invoked.
 */
function getSupabaseUrl(): string {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  if (!url) {
    throw new Error(
      '[Supabase] NEXT_PUBLIC_SUPABASE_URL is not set. ' +
        'Add it to .env.local — see .env.local.example.',
    )
  }
  return url
}

/**
 * Returns the NEXT_PUBLIC_SUPABASE_ANON_KEY env var, throwing a clear error
 * at runtime if it's missing.
 */
function getSupabaseAnonKey(): string {
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!key) {
    throw new Error(
      '[Supabase] NEXT_PUBLIC_SUPABASE_ANON_KEY is not set. ' +
        'Add it to .env.local — see .env.local.example.',
    )
  }
  return key
}

/**
 * Creates a Supabase client suitable for Server Components, Server Actions,
 * and Route Handlers.
 *
 * Session state is read from and written to the request cookie store via
 * the next/headers cookies() helper. Calling code must be async because
 * cookies() returns a Promise in Next.js 16.
 *
 * @example
 * ```ts
 * // app/dashboard/page.tsx (Server Component)
 * import { createClient } from '@/lib/supabase/server'
 *
 * export default async function DashboardPage() {
 *   const supabase = await createClient()
 *   const { data: participant } = await supabase
 *     .from('participants')
 *     .select('*')
 *     .eq('auth_user_id', (await supabase.auth.getUser()).data.user?.id ?? '')
 *     .single()
 *   // ...
 * }
 * ```
 */
export async function createClient() {
  const cookieStore = await cookies()

  return createServerClient<Database>(getSupabaseUrl(), getSupabaseAnonKey(), {
    cookies: {
      getAll() {
        return cookieStore.getAll()
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options)
          })
        } catch {
          // setAll is called from Server Components where cookies cannot be
          // mutated. This is expected — middleware handles session refresh.
        }
      },
    },
  })
}
