/**
 * @file lib/supabase/client.ts
 *
 * Browser-side Supabase client for use in Client Components ('use client').
 *
 * Uses @supabase/ssr createBrowserClient which manages the session via
 * browser cookies automatically. The instance is memoized as a module-level
 * singleton so React re-renders don't create multiple connections.
 *
 * Do NOT import this file in Server Components — use lib/supabase/server.ts.
 */

'use client'

import { createBrowserClient } from '@supabase/ssr'
import type { SupabaseClient } from '@supabase/supabase-js'

import type { Database } from './types'

// Singleton — one client per browser tab.
let supabase: SupabaseClient<Database> | undefined

/**
 * Returns the NEXT_PUBLIC_SUPABASE_URL env var, throwing a clear runtime
 * error if it is missing.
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
 * Returns the NEXT_PUBLIC_SUPABASE_ANON_KEY env var, throwing a clear runtime
 * error if it is missing.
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
 * Returns the memoized browser Supabase client.
 *
 * Call this inside Client Components or custom hooks. The singleton is
 * created on first call and reused for the lifetime of the browser tab.
 *
 * @example
 * ```tsx
 * 'use client'
 * import { createClient } from '@/lib/supabase/client'
 *
 * export function SignOutButton() {
 *   const supabase = createClient()
 *
 *   async function handleSignOut() {
 *     await supabase.auth.signOut()
 *   }
 *
 *   return <button onClick={handleSignOut}>Sign out</button>
 * }
 * ```
 */
export function createClient(): SupabaseClient<Database> {
  if (!supabase) {
    supabase = createBrowserClient<Database>(getSupabaseUrl(), getSupabaseAnonKey())
  }
  return supabase
}
