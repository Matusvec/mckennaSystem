'use client'

/**
 * @file app/login/login-form.tsx
 *
 * Client Component — handles the magic-link sign-in form with pending and
 * success states. Calls the `signInWithMagicLink` Server Action via
 * `useTransition` so React keeps the button disabled while the action is
 * in-flight without a full page reload.
 */

import { useTransition, useState } from 'react'
import { signInWithMagicLink } from './actions'

/** Inline spinner SVG — no extra package required. */
function Spinner() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4 animate-spin"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  )
}

/**
 * Magic-link login form.
 *
 * States:
 *  - idle: shows email input + submit button
 *  - submitting: button disabled with spinner
 *  - success: form replaced with "check your inbox" message
 *  - error: red banner above form with error message
 */
export function LoginForm() {
  const [isPending, startTransition] = useTransition()
  const [sentTo, setSentTo] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  function handleSubmit(formData: FormData) {
    setError(null)
    startTransition(async () => {
      const result = await signInWithMagicLink(formData)
      if (result.ok) {
        setSentTo(formData.get('email') as string)
      } else {
        setError(result.message ?? 'Something went wrong. Please try again.')
      }
    })
  }

  // Success state — replace form with confirmation message.
  if (sentTo) {
    return (
      <div
        role="status"
        aria-live="polite"
        style={{
          padding: '1.5rem',
          borderRadius: 'var(--radius-md)',
          backgroundColor: 'var(--color-success-bg)',
          border: '1px solid var(--color-success-border)',
        }}
      >
        <p
          style={{
            fontFamily: 'var(--font-sans)',
            color: 'var(--color-success)',
            fontWeight: 600,
            marginBottom: '0.375rem',
          }}
        >
          Check your inbox
        </p>
        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.9375rem',
            color: 'var(--color-ink-secondary)',
            lineHeight: 'var(--leading-body)',
          }}
        >
          A sign-in link was sent to{' '}
          <strong style={{ color: 'var(--color-ink)' }}>{sentTo}</strong>. The
          link is valid for 1 hour.
        </p>
      </div>
    )
  }

  return (
    <form action={handleSubmit} noValidate>
      {/* Error banner — only shown when the server action returns an error */}
      {error && (
        <div
          role="alert"
          aria-live="assertive"
          style={{
            marginBottom: '1.25rem',
            padding: '0.875rem 1rem',
            borderRadius: 'var(--radius)',
            backgroundColor: 'var(--color-destructive-bg)',
            border: '1px solid var(--color-destructive-border)',
            color: 'var(--color-destructive)',
            fontFamily: 'var(--font-sans)',
            fontSize: '0.9375rem',
          }}
        >
          {error}
        </div>
      )}

      {/* Email input */}
      <div style={{ marginBottom: '1.25rem' }}>
        <label
          htmlFor="email"
          style={{
            display: 'block',
            fontFamily: 'var(--font-sans)',
            fontSize: '0.9375rem',
            fontWeight: 600,
            color: 'var(--color-ink)',
            marginBottom: '0.5rem',
          }}
        >
          Email address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="you@example.com"
          disabled={isPending}
          style={{
            display: 'block',
            width: '100%',
            padding: '0.75rem 1rem',
            borderRadius: 'var(--radius)',
            border: '1px solid var(--color-border)',
            backgroundColor: 'var(--color-surface)',
            color: 'var(--color-ink)',
            fontFamily: 'var(--font-sans)',
            fontSize: '1rem',
            lineHeight: 'var(--leading-ui)',
            boxShadow: 'var(--shadow-warm-xs)',
            outline: 'none',
            transition: 'border-color 150ms ease, box-shadow 150ms ease',
            opacity: isPending ? 0.6 : 1,
            boxSizing: 'border-box',
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = 'var(--color-border-strong)'
            e.currentTarget.style.boxShadow = 'var(--shadow-amber-focus)'
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = 'var(--color-border)'
            e.currentTarget.style.boxShadow = 'var(--shadow-warm-xs)'
          }}
        />
        <p
          style={{
            marginTop: '0.5rem',
            fontFamily: 'var(--font-sans)',
            fontSize: '0.8125rem',
            color: 'var(--color-muted)',
          }}
        >
          Use your @nd.edu email if you&apos;re staff or a coordinator.
        </p>
      </div>

      {/* Submit button — amber primary CTA */}
      <button
        type="submit"
        disabled={isPending}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.5rem',
          width: '100%',
          padding: '0.8125rem 1.5rem',
          borderRadius: 'var(--radius)',
          border: 'none',
          backgroundColor: isPending
            ? 'var(--color-amber-400)'
            : 'var(--color-accent)',
          color: 'var(--color-accent-foreground)',
          fontFamily: 'var(--font-sans)',
          fontSize: '1rem',
          fontWeight: 600,
          cursor: isPending ? 'not-allowed' : 'pointer',
          transition: 'background-color 150ms ease, box-shadow 150ms ease',
          boxShadow: 'var(--shadow-warm-sm)',
        }}
        onMouseEnter={(e) => {
          if (!isPending) {
            e.currentTarget.style.backgroundColor = 'var(--color-accent-hover)'
          }
        }}
        onMouseLeave={(e) => {
          if (!isPending) {
            e.currentTarget.style.backgroundColor = 'var(--color-accent)'
          }
        }}
        onFocus={(e) => {
          e.currentTarget.style.boxShadow = 'var(--shadow-amber-focus)'
        }}
        onBlur={(e) => {
          e.currentTarget.style.boxShadow = 'var(--shadow-warm-sm)'
        }}
      >
        {isPending && <Spinner />}
        {isPending ? 'Sending link\u2026' : 'Send sign-in link'}
      </button>
    </form>
  )
}
