import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { ProgramsView } from './programs-view'

export const metadata = {
  title: 'The 80 Steps — UPBI Ignite',
  description:
    'A complete curriculum across three stages: Planning, Launch, Stabilization. Browse every step.',
}

export default function ProgramsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="bg-cream-100">
        <header className="border-border border-b px-6 pt-24 pb-14 sm:pt-32">
          <div className="mx-auto max-w-5xl">
            <p
              className="mb-4 text-xs font-semibold uppercase"
              style={{
                color: 'var(--color-gold-700)',
                letterSpacing: 'var(--tracking-eyebrow)',
                fontFamily: 'var(--font-sans)',
              }}
            >
              The curriculum
            </p>
            <h1
              className="font-display text-navy-900 max-w-3xl text-balance font-bold"
              style={{
                fontSize: 'clamp(2.25rem, 5vw, 3.75rem)',
                lineHeight: '1.05',
                letterSpacing: '-0.02em',
              }}
            >
              The 80 Steps to Sustainability.
            </h1>
            <div
              aria-hidden="true"
              className="bg-amber-500 mt-6 h-[3px] w-12 rounded-full"
            />
            <p className="text-ink-secondary mt-6 max-w-2xl text-lg leading-relaxed">
              A complete curriculum across three stages — Planning, Launch,
              Stabilization. Milestone steps are celebrated as graduations from
              one stage to the next.
            </p>
          </div>
        </header>
        <ProgramsView />
      </main>
      <SiteFooter />
    </>
  )
}
