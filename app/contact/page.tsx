import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { ContactForm } from './contact-form'

export const metadata = {
  title: 'Contact — UPBI Ignite',
  description: 'Get in touch with the McKenna Center about Ignite.',
}

const FAQS = [
  {
    q: 'How do I apply to Ignite?',
    a: 'Visit the Apply page and complete the short application. We review every submission, usually within 5 business days.',
  },
  {
    q: "I'd like to mentor — what's the time commitment?",
    a: "Mentors commit to one structured 4-hour engagement during their matched entrepreneur's active stage, plus availability for occasional questions in chat over the program's duration.",
  },
  {
    q: 'I want to donate or support the program — what are my options?',
    a: 'Reach out using the form on this page or contact the McKenna Center directly. We can route you to the giving office at Notre Dame.',
  },
]

export default function ContactPage() {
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
              Reach the team
            </p>
            <h1
              className="font-display text-navy-900 text-balance font-bold"
              style={{
                fontSize: 'clamp(2.25rem, 5vw, 3.75rem)',
                lineHeight: '1.05',
                letterSpacing: '-0.02em',
              }}
            >
              Get in touch.
            </h1>
            <div
              aria-hidden="true"
              className="bg-amber-500 mt-6 h-[3px] w-12 rounded-full"
            />
            <p className="text-ink-secondary mt-6 text-lg leading-relaxed">
              Questions about applying, mentoring, donating, or anything
              else? Send a note. We read every message.
            </p>
          </div>
        </header>

        <section className="px-6 py-16">
          <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <ContactForm />
            </div>
            <aside className="space-y-8 lg:col-span-2">
              <div>
                <h2 className="font-display text-navy-900 text-xl font-bold">
                  By post
                </h2>
                <address className="text-ink-secondary not-italic mt-2 text-sm leading-relaxed">
                  McKenna Center for Human Development
                  <br />
                  &amp; Global Business
                  <br />
                  4139 Jenkins Nanovic Halls
                  <br />
                  University of Notre Dame
                  <br />
                  Notre Dame, IN 46556
                </address>
              </div>
              <div>
                <h2 className="font-display text-navy-900 text-xl font-bold">
                  By phone
                </h2>
                <p className="text-ink-secondary mt-2 text-sm">
                  <a
                    href="tel:+15746319880"
                    className="text-amber-700 hover:text-amber-800 font-semibold"
                  >
                    +1 574-631-9880
                  </a>{' '}
                  · Dr. Morris direct line
                </p>
              </div>
              <div>
                <h2 className="font-display text-navy-900 text-xl font-bold">
                  Who answers what
                </h2>
                <ul className="text-ink-secondary mt-2 space-y-2 text-sm leading-relaxed">
                  <li>
                    <span className="text-ink font-semibold">
                      Apply / mentor / general:
                    </span>{' '}
                    <a
                      href="mailto:mespino6@nd.edu"
                      className="text-amber-700 hover:text-amber-800"
                    >
                      mespino6@nd.edu
                    </a>
                  </li>
                  <li>
                    <span className="text-ink font-semibold">
                      Partnering with UPBI:
                    </span>{' '}
                    <a
                      href="mailto:mmorri24@nd.edu"
                      className="text-amber-700 hover:text-amber-800"
                    >
                      mmorri24@nd.edu
                    </a>{' '}
                    (Dr. Morris)
                  </li>
                  <li>
                    <span className="text-ink font-semibold">
                      Press / donations:
                    </span>{' '}
                    <a
                      href="mailto:mckennacenter@nd.edu"
                      className="text-amber-700 hover:text-amber-800"
                    >
                      mckennacenter@nd.edu
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h2 className="font-display text-navy-900 text-xl font-bold">
                  Response time
                </h2>
                <p className="text-ink-secondary mt-2 text-sm leading-relaxed">
                  Within 2 business days. If you&apos;re asking about an
                  active cohort, reach out to your coordinator first — they
                  respond faster than this inbox.
                </p>
              </div>
            </aside>
          </div>
        </section>

        <section className="bg-cream-50 border-border border-t px-6 py-16">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-navy-900 text-3xl font-bold">
              Frequently asked.
            </h2>
            <div className="mt-8 space-y-3">
              {FAQS.map((f) => (
                <details
                  key={f.q}
                  className="group bg-cream-100 border-border hover:border-border-strong rounded-lg border p-5 transition open:shadow-warm-sm"
                >
                  <summary className="text-navy-900 cursor-pointer list-none text-base font-semibold marker:hidden focus-visible:outline-none">
                    <span className="flex items-center justify-between gap-4">
                      {f.q}
                      <span
                        aria-hidden="true"
                        className="text-amber-700 text-xl font-bold transition group-open:rotate-45"
                      >
                        +
                      </span>
                    </span>
                  </summary>
                  <p className="text-ink-secondary mt-3 text-sm leading-relaxed">
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
