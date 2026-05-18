import Link from 'next/link'
import type { Route } from 'next'
import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { Button } from '@/components/ui/button'
import { ArrowRight } from '@/components/ui/icons'

export const metadata = {
  title: 'Page not found — UPBI Ignite',
}

export default function NotFound() {
  return (
    <>
      <SiteHeader />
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
            404
          </p>
          <h1
            className="font-display text-navy-900 max-w-xl text-balance font-bold"
            style={{
              fontSize: 'clamp(2.25rem, 5vw, 3.5rem)',
              lineHeight: '1.05',
              letterSpacing: '-0.02em',
            }}
          >
            We couldn&apos;t find that page.
          </h1>
          <div
            aria-hidden="true"
            className="bg-amber-500 mt-6 h-[3px] w-12 rounded-full"
          />
          <p className="text-ink-secondary mt-6 max-w-md text-base leading-relaxed">
            The link may be old, the page may have moved, or it might never
            have existed. Head back to the start.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg">
              <Link href="/">
                Back to home <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href={'/programs' as Route}>Browse the 80 steps</Link>
            </Button>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
