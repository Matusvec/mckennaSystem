import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { BringIgniteForm } from './bring-ignite-form'
import { PROFESSOR } from '@/lib/data/contacts'

export const metadata = {
  title: 'Bring Ignite to my city — UPBI',
  description:
    'For city programs, university entrepreneurship centers, and community organizations interested in hosting a UPBI cohort.',
}

export default function BringIgnitePage() {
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
              For city-program leaders
            </p>
            <h1
              className="font-display text-navy-900 text-balance font-bold"
              style={{
                fontSize: 'clamp(2.25rem, 5vw, 3.75rem)',
                lineHeight: '1.05',
                letterSpacing: '-0.02em',
              }}
            >
              Bring Ignite to your city.
            </h1>
            <div
              aria-hidden="true"
              className="bg-amber-500 mt-6 h-[3px] w-12 rounded-full"
            />
            <p className="text-ink-secondary mt-6 text-lg leading-relaxed">
              UPBI works through partner organizations in each city — a
              university entrepreneurship center, a city economic-development
              office, a community development organization, or a network of
              existing mentors. We provide the curriculum, the coordinator
              playbook, the bootcamp materials, and the mentor methodology.
              You provide the local relationships.
            </p>
          </div>
        </header>

        <section className="px-6 py-16">
          <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <BringIgniteForm />
            </div>
            <aside className="space-y-6 lg:col-span-2">
              <div>
                <h2 className="font-display text-navy-900 text-xl font-bold">
                  What partner cities get
                </h2>
                <ul className="text-ink-secondary mt-3 space-y-2 text-sm leading-relaxed">
                  <li>
                    <span className="text-ink font-semibold">
                      The Stepwise Method
                    </span>{' '}
                    — Dr. Morris&apos;s 80-step framework, ready to run.
                  </li>
                  <li>
                    <span className="text-ink font-semibold">
                      The 8-week bootcamp curriculum
                    </span>{' '}
                    — PowerPoints, handouts, teaching notes, video lectures,
                    guest entrepreneur examples.
                  </li>
                  <li>
                    <span className="text-ink font-semibold">
                      The mentor and student-consultant playbooks
                    </span>{' '}
                    — selection, training, matching, and engagement structure.
                  </li>
                  <li>
                    <span className="text-ink font-semibold">
                      Coordinator training
                    </span>{' '}
                    — onboarding and ongoing peer support across partner
                    cities.
                  </li>
                  <li>
                    <span className="text-ink font-semibold">
                      The annual partners&apos; meeting
                    </span>{' '}
                    — peer learning across UPBI cohorts.
                  </li>
                </ul>
              </div>
              <div>
                <h2 className="font-display text-navy-900 text-xl font-bold">
                  Routes directly to
                </h2>
                <p className="text-ink-secondary mt-2 text-sm">
                  <span className="text-ink font-semibold">
                    {PROFESSOR.fullName}
                  </span>
                  <br />
                  Director, UPBI · McKenna Center
                  <br />
                  <a
                    href={`mailto:${PROFESSOR.email}`}
                    className="text-amber-700 hover:text-amber-800 font-semibold"
                  >
                    {PROFESSOR.email}
                  </a>
                </p>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
