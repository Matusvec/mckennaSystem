'use client'

/**
 * @file components/auth/sign-out-button.tsx
 *
 * Client Component — posts to /logout to sign the current user out.
 *
 * Using a <form> POST rather than a plain link or onClick prevents CSRF-via-GET
 * and works without JavaScript (progressive enhancement).
 *
 * @example
 * ```tsx
 * // app/(authenticated)/layout.tsx
 * import { SignOutButton } from '@/components/auth/sign-out-button'
 *
 * export default function AuthLayout({ children }) {
 *   return (
 *     <>
 *       <nav><SignOutButton /></nav>
 *       {children}
 *     </>
 *   )
 * }
 * ```
 */

interface SignOutButtonProps {
  /** Optional label override. Defaults to "Sign out". */
  label?: string
  /** Optional additional inline styles on the button element. */
  style?: React.CSSProperties
}

/**
 * A minimal sign-out button that POSTs to `/logout`.
 * Styling matches the Earned Authority design system — restrained, no drama.
 */
export function SignOutButton({
  label = 'Sign out',
  style,
}: SignOutButtonProps) {
  return (
    <form method="post" action="/logout">
      <button
        type="submit"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.375rem',
          padding: '0.4375rem 0.875rem',
          borderRadius: 'var(--radius)',
          border: '1px solid var(--color-border)',
          backgroundColor: 'transparent',
          color: 'var(--color-ink-secondary)',
          fontFamily: 'var(--font-sans)',
          fontSize: '0.875rem',
          fontWeight: 500,
          cursor: 'pointer',
          transition: 'background-color 150ms ease, color 150ms ease',
          ...style,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = 'var(--color-cream-200)'
          e.currentTarget.style.color = 'var(--color-ink)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'transparent'
          e.currentTarget.style.color = 'var(--color-ink-secondary)'
        }}
      >
        {label}
      </button>
    </form>
  )
}
