'use server'

/**
 * @file app/login/actions.ts
 *
 * Server Actions for the login page.
 *
 * Magic-link flow:
 *   1. Client submits email via the LoginForm component.
 *   2. `signInWithMagicLink` is called as a Server Action.
 *   3. Supabase sends the OTP email; the link redirects to `/auth/callback`.
 *   4. The callback route exchanges the code for a session and redirects the
 *      user to `/dashboard` (or a safe `?next=` path).
 */

import { createClient } from '@/lib/supabase/server'

/** Shape returned by `signInWithMagicLink`. */
export type MagicLinkResult =
  | { ok: true }
  | { ok: false; message: string }

/**
 * Sends a magic-link (OTP) email to the given address via Supabase Auth.
 *
 * The `emailRedirectTo` must point to the deployed origin + `/auth/callback`
 * so Supabase knows where to redirect after the user clicks the link.
 * In development this defaults to `http://localhost:3000/auth/callback`.
 * On Vercel, set `NEXT_PUBLIC_SITE_URL` to the canonical production URL.
 *
 * @param formData - FormData from the login form containing an `email` field.
 * @returns `{ ok: true }` on success, `{ ok: false, message }` on error.
 */
export async function signInWithMagicLink(
  formData: FormData,
): Promise<MagicLinkResult> {
  const email = (formData.get('email') as string | null)?.trim()

  if (!email) {
    return { ok: false, message: 'Please enter your email address.' }
  }

  // Basic format guard — Supabase will validate further, but catch obvious
  // mistakes before making a network call.
  if (!email.includes('@')) {
    return { ok: false, message: 'Please enter a valid email address.' }
  }

  // Derive the redirect URL:
  //   NEXT_PUBLIC_SITE_URL → canonical deployed URL (e.g. https://ignite.upbi.org)
  //   NEXT_PUBLIC_APP_URL  → fallback used elsewhere in the codebase
  //   localhost:3000       → final dev fallback
  //
  // IMPORTANT: On Vercel, set NEXT_PUBLIC_SITE_URL to the canonical production
  // domain so magic-link emails contain the right callback URL. Without this,
  // links sent in prod will point to localhost and fail.
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    process.env.NEXT_PUBLIC_APP_URL ??
    'http://localhost:3000'

  const emailRedirectTo = `${siteUrl}/auth/callback`

  try {
    const supabase = await createClient()
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        // shouldCreateUser: false prevents sign-up via magic link if you want
        // to restrict to invited users only. For now we allow new users.
        shouldCreateUser: true,
        emailRedirectTo,
      },
    })

    if (error) {
      // Supabase rate-limits OTP sends — surface a friendly message.
      if (error.message.toLowerCase().includes('rate limit')) {
        return {
          ok: false,
          message:
            'Too many requests. Please wait a moment before trying again.',
        }
      }
      return { ok: false, message: error.message }
    }

    return { ok: true }
  } catch {
    return {
      ok: false,
      message: 'Unable to connect. Please check your connection and try again.',
    }
  }
}
