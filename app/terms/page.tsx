import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'

export const metadata = {
  title: 'Terms — UPBI Ignite',
}

export default function TermsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="bg-cream-100">
        <article className="mx-auto max-w-3xl px-6 pt-24 pb-20 sm:pt-32">
          <p
            className="mb-4 text-xs font-semibold uppercase"
            style={{
              color: 'var(--color-gold-700)',
              letterSpacing: 'var(--tracking-eyebrow)',
              fontFamily: 'var(--font-sans)',
            }}
          >
            Legal
          </p>
          <h1
            className="font-display text-navy-900 text-balance font-bold"
            style={{
              fontSize: 'clamp(2.25rem, 5vw, 3.5rem)',
              lineHeight: '1.05',
              letterSpacing: '-0.02em',
            }}
          >
            Terms of use.
          </h1>
          <div
            aria-hidden="true"
            className="bg-amber-500 mt-6 h-[3px] w-12 rounded-full"
          />
          <p className="text-ink-muted mt-6 text-sm">
            Effective: <strong>2026-05-18</strong> (placeholder — final review pending)
          </p>

          <div className="text-ink-secondary mt-10 space-y-8 text-base leading-relaxed">
            <section>
              <h2 className="font-display text-navy-900 mb-2 text-2xl font-bold">
                The short version.
              </h2>
              <p>
                Ignite is an educational program operated by the McKenna
                Center for Human Development at the University of Notre Dame.
                Don&apos;t use this site for anything illegal, don&apos;t
                attack it, and treat your coordinators and fellow cohort
                members with respect. The Financial Guide is not a substitute
                for tax, legal, or investment advice.
              </p>
            </section>

            <section>
              <h2 className="font-display text-navy-900 mb-2 text-2xl font-bold">
                Eligibility and accounts.
              </h2>
              <p>
                You must be at least 18 years old, be enrolled in or applying
                to an Ignite cohort, and accept these terms to use the
                authenticated parts of the site. You are responsible for
                keeping your account credentials secure.
              </p>
            </section>

            <section>
              <h2 className="font-display text-navy-900 mb-2 text-2xl font-bold">
                Acceptable use.
              </h2>
              <ul className="list-disc space-y-2 pl-6">
                <li>Don&apos;t use the site to break the law.</li>
                <li>
                  Don&apos;t attempt to access another participant&apos;s
                  records, or scrape data you don&apos;t have permission to
                  access.
                </li>
                <li>
                  Don&apos;t treat the Financial Guide as a source of tax,
                  legal, or investment advice. The Guide refuses these on
                  request and is not authorized to give them.
                </li>
                <li>
                  Don&apos;t share your magic-link sign-in email with anyone.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-navy-900 mb-2 text-2xl font-bold">
                Intellectual property.
              </h2>
              <p>
                The 80 Steps curriculum, the professor&apos;s lectures, and
                the worksheets distributed through Ignite remain the property
                of [PROFESSOR NAME] and the University of Notre Dame. They are
                licensed to you for personal use during the program. You may
                not redistribute them.
              </p>
              <p>
                Anything you write — your application, your notes, your chat
                messages — remains yours. We use it only to run the program
                for you.
              </p>
            </section>

            <section>
              <h2 className="font-display text-navy-900 mb-2 text-2xl font-bold">
                Disclaimers.
              </h2>
              <p>
                The site is provided as-is. Outcomes in your business depend
                on many factors outside the program&apos;s control. The
                Financial Guide is a research-backed AI but is not infallible
                — verify anything that materially affects your business.
              </p>
            </section>

            <section>
              <h2 className="font-display text-navy-900 mb-2 text-2xl font-bold">
                Termination.
              </h2>
              <p>
                You may stop using the site at any time. The McKenna Center
                may terminate access for violations of these terms. Either way,
                your data export and deletion rights described in the Privacy
                policy still apply.
              </p>
            </section>

            <p className="text-ink-muted text-sm italic">
              This page is a placeholder. Final terms will be reviewed by
              Notre Dame&apos;s Office of General Counsel before public launch.
            </p>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  )
}
