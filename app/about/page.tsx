import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { Card, CardContent } from '@/components/ui/card'

export const metadata = {
  title: 'About — UPBI Ignite',
  description:
    'Why Ignite exists. About the McKenna Center, [PROFESSOR NAME], and the principles behind the program.',
}

const PRINCIPLES = [
  {
    title: 'Earned authority, not generic motivation.',
    body: 'The curriculum comes from a single body of research at Notre Dame. The Financial Guide cites the lecture it learned from. We never substitute style for evidence.',
  },
  {
    title: 'Personalized, not one-size-fits-all.',
    body: "Where you are in your business decides what you see. A first-time founder shouldn't be served the same step list as a five-year veteran.",
  },
  {
    title: 'Cohort visibility, not leaderboards.',
    body: "You see what your cohort is working on this week — never who's 'ahead'. Comparison demotivates the people who most need encouragement.",
  },
  {
    title: 'Built to last beyond the workshop.',
    body: 'Most programs end the day the cohort ends. Ignite is designed for the months and years after — when the real work happens alone, at midnight, between paying customers.',
  },
]

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="bg-cream-100">
        <Hero />
        <WhyExists />
        <McKennaCenter />
        <Professor />
        <Principles />
      </main>
      <SiteFooter />
    </>
  )
}

function Hero() {
  return (
    <section className="border-border border-b px-6 pt-24 pb-14 sm:pt-32">
      <div className="mx-auto max-w-3xl">
        <p
          className="mb-4 text-xs font-semibold uppercase"
          style={{
            color: 'var(--color-gold-700)',
            letterSpacing: 'var(--tracking-eyebrow)',
            fontFamily: 'var(--font-sans)',
          }}
        >
          About Ignite
        </p>
        <h1
          className="font-display text-navy-900 text-balance font-bold"
          style={{
            fontSize: 'clamp(2.25rem, 5vw, 3.75rem)',
            lineHeight: '1.05',
            letterSpacing: '-0.02em',
          }}
        >
          Why Ignite exists.
        </h1>
        <div
          aria-hidden="true"
          className="bg-amber-500 mt-6 h-[3px] w-12 rounded-full"
        />
        <p className="text-ink-secondary mt-6 text-lg leading-relaxed">
          Entrepreneurs don&apos;t need another inspirational workshop. They
          need structure — a sequence that knows where they are this week,
          what worked for the 400 people who came before them, and what to do
          when they&apos;re stuck at 11pm on a Tuesday.
        </p>
      </div>
    </section>
  )
}

function WhyExists() {
  return (
    <section className="border-border bg-cream-50 border-b px-6 py-20">
      <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <p
            className="text-ink-secondary mb-2 text-xs font-semibold uppercase"
            style={{
              letterSpacing: 'var(--tracking-eyebrow)',
              fontFamily: 'var(--font-sans)',
            }}
          >
            From Airtable to operating system
          </p>
          <h2 className="font-display text-navy-900 text-3xl font-bold">
            Why we rebuilt the program.
          </h2>
        </div>
        <div className="text-ink-secondary space-y-5 text-base leading-relaxed lg:col-span-3">
          <p>
            For years the McKenna Center ran Ignite using Airtable, Google
            Forms, WordPress, and a lot of email. It worked — entrepreneurs
            graduated, businesses grew — but the system fought the people
            using it. Coordinators retyped the same information into five
            tools. Entrepreneurs filled out 6-month, 12-month, 24-month
            surveys that felt like compliance, not progress.
          </p>
          <p>
            Ignite is the rewrite. One application, one record per
            entrepreneur, one place the curriculum lives. The AI does the
            heavy lifting on data capture so the humans can do the heavy
            lifting on the actual business advice.
          </p>
        </div>
      </div>
    </section>
  )
}

function McKennaCenter() {
  return (
    <section className="border-border border-b px-6 py-20">
      <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <p
            className="text-ink-secondary mb-2 text-xs font-semibold uppercase"
            style={{
              letterSpacing: 'var(--tracking-eyebrow)',
              fontFamily: 'var(--font-sans)',
            }}
          >
            About the home institution
          </p>
          <h2 className="font-display text-navy-900 text-3xl font-bold">
            McKenna Center for Human Development.
          </h2>
        </div>
        <div className="text-ink-secondary space-y-5 text-base leading-relaxed lg:col-span-3">
          <p>
            The McKenna Center for Human Development is housed in the Mendoza
            College of Business at the University of Notre Dame. Its work
            focuses on small-business research and applied entrepreneurship
            programs that meet entrepreneurs where they actually live and
            work.
          </p>
          <p>
            Ignite is one of the Center&apos;s longest-running programs and
            the spiritual home of this rebuild.
          </p>
        </div>
      </div>
    </section>
  )
}

function Professor() {
  return (
    <section className="border-border bg-cream-50 border-b px-6 py-20">
      <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-2 lg:items-start">
        <div>
          <Card className="bg-cream-100 border-border overflow-hidden">
            <div
              className="bg-navy-900 flex aspect-[4/5] items-center justify-center"
              aria-label="Portrait photo of [PROFESSOR NAME] — placeholder"
            >
              <p className="text-cream-50 px-6 text-center text-sm font-medium">
                Portrait of [PROFESSOR NAME]
                <br />
                <span className="text-cream-200 text-xs">photo coming</span>
              </p>
            </div>
            <CardContent className="p-6">
              <p className="font-display text-navy-900 text-xl font-bold">
                [PROFESSOR NAME]
              </p>
              <p className="text-ink-secondary mt-1 text-sm">
                [PhD title], Mendoza College of Business
              </p>
            </CardContent>
          </Card>
        </div>
        <div>
          <p
            className="text-ink-secondary mb-2 text-xs font-semibold uppercase"
            style={{
              letterSpacing: 'var(--tracking-eyebrow)',
              fontFamily: 'var(--font-sans)',
            }}
          >
            About the professor
          </p>
          <h2 className="font-display text-navy-900 text-3xl font-bold">
            [PROFESSOR NAME].
          </h2>
          <div className="text-ink-secondary mt-6 space-y-5 text-base leading-relaxed">
            <p>
              [Bio paragraph TBD — awaiting interview. Cover: years at Notre
              Dame, fields of research, books or papers, and the path that led
              to creating Ignite.]
            </p>
            <p>
              [Second paragraph: a specific anecdote that conveys the
              practical, evidence-based stance the curriculum takes.]
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Principles() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <p
          className="text-ink-secondary mb-2 text-xs font-semibold uppercase"
          style={{
            letterSpacing: 'var(--tracking-eyebrow)',
            fontFamily: 'var(--font-sans)',
          }}
        >
          What we believe
        </p>
        <h2 className="font-display text-navy-900 max-w-2xl text-balance text-3xl font-bold sm:text-4xl">
          Four principles behind every product decision.
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {PRINCIPLES.map((p, i) => (
            <Card key={p.title} className="bg-cream-50 border-border">
              <CardContent className="p-7">
                <span className="text-amber-700 mb-2 inline-block text-xs font-semibold uppercase tracking-wide">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display text-navy-900 text-xl font-bold leading-snug">
                  {p.title}
                </h3>
                <p className="text-ink-secondary mt-3 text-sm leading-relaxed">
                  {p.body}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
