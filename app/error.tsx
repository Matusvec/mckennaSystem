'use client'

import * as React from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  React.useEffect(() => {
    console.error('[app error]', error)
  }, [error])

  return (
    <main id="main-content" className="bg-cream-100">
      <section className="flex min-h-[60vh] flex-col items-center justify-center px-6 py-24 text-center">
        <p
          className="mb-3 text-xs font-semibold uppercase"
          style={{
            color: 'var(--color-gold-700)',
            letterSpacing: 'var(--tracking-eyebrow)',
            fontFamily: 'var(--font-sans)',
          }}
        >
          Something went wrong
        </p>
        <h1
          className="font-display text-navy-900 max-w-xl text-balance font-bold"
          style={{
            fontSize: 'clamp(2.25rem, 5vw, 3.5rem)',
            lineHeight: '1.05',
            letterSpacing: '-0.02em',
          }}
        >
          That didn&apos;t work.
        </h1>
        <div
          aria-hidden="true"
          className="bg-amber-500 mt-6 h-[3px] w-12 rounded-full"
        />
        <p className="text-ink-secondary mt-6 max-w-md text-base leading-relaxed">
          A small piece of the page failed to load. Try again — if it keeps
          happening, drop us a note from the contact page.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button type="button" size="lg" onClick={reset}>
            Try again
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/">Back to home</Link>
          </Button>
        </div>
        {error.digest && (
          <p className="text-ink-muted mt-8 text-xs">
            Reference: {error.digest}
          </p>
        )}
      </section>
    </main>
  )
}
