import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { ApplyForm } from './apply-form'

export const metadata = {
  title: 'Apply — UPBI Ignite',
  description:
    'Apply to the next Ignite cohort. About 5 minutes, reviewed within a week.',
}

export default function ApplyPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="bg-cream-100">
        <header className="border-border border-b px-6 pt-24 pb-14 sm:pt-32">
          <div className="mx-auto max-w-3xl">
            <p
              className="mb-4 text-xs font-semibold uppercase"
              style={{
                color: 'var(--color-gold-700)',
                letterSpacing: 'var(--tracking-eyebrow)',
                fontFamily: 'var(--font-sans)',
              }}
            >
              Apply to the next cohort
            </p>
            <h1
              className="font-display text-navy-900 text-balance font-bold"
              style={{
                fontSize: 'clamp(2.25rem, 5vw, 3.75rem)',
                lineHeight: '1.05',
                letterSpacing: '-0.02em',
              }}
            >
              Start your application.
            </h1>
            <div
              aria-hidden="true"
              className="bg-amber-500 mt-6 h-[3px] w-12 rounded-full"
            />
            <p className="text-ink-secondary mt-6 text-lg leading-relaxed">
              About five minutes. We review every one — usually within a
              week. You&apos;ll get a magic link to track your application.
            </p>
          </div>
        </header>
        <section className="px-6 py-16">
          <div className="mx-auto max-w-2xl">
            <ApplyForm />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
