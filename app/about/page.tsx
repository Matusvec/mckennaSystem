import Link from 'next/link'
import type { Route } from 'next'
import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { PROFESSOR, MCKENNA_ADDRESS } from '@/lib/data/contacts'
import { PARTNER_CITIES, CITY_COUNT_AT_2025_MEETING } from '@/lib/data/cities'
import { ArrowRight, Award, Mail } from '@/components/ui/icons'

export const metadata = {
  title: 'About — UPBI Ignite',
  description:
    "The McKenna Center's Urban Poverty & Business Initiative, the Stepwise Method, and Dr. Michael H. Morris's philosophy on walking with entrepreneurs.",
}

const PRINCIPLES = [
  {
    title: 'Step-by-step, not five-year-plan.',
    body: 'The entrepreneurial journey is messy, chaotic, adaptive, and emergent — especially under adversity. We don&apos;t paper over that with planning theater. Each of the 80 steps puts one strong building block in place.',
  },
  {
    title: 'Walk with, not preach to.',
    body: 'Coordinators and mentors walk alongside entrepreneurs through the program. We give the structure; the entrepreneur does the work. For every step we help take, they take two more on their own.',
  },
  {
    title: 'Cohort visibility, not leaderboards.',
    body: 'Entrepreneurs see what their cohort is working on this week — never who&apos;s ahead. Comparison demotivates the people who most need encouragement.',
  },
  {
    title: 'Earned authority, not generic motivation.',
    body: 'The curriculum comes from a single body of research at Notre Dame. The Financial Guide cites the lecture it learned from. We never substitute style for evidence.',
  },
]

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="bg-cream-100">
        <Hero />
        <Philosophy />
        <Professor />
        <McKennaCenter />
        <BoyceAwards />
        <Principles />
        <PartnerCities />
        <Contact />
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
          About UPBI Ignite
        </p>
        <h1
          className="font-display text-navy-900 text-balance font-bold"
          style={{
            fontSize: 'clamp(2.25rem, 5vw, 3.75rem)',
            lineHeight: '1.05',
            letterSpacing: '-0.02em',
          }}
        >
          Entrepreneurship as a journey,
          <br />
          walked together.
        </h1>
        <div
          aria-hidden="true"
          className="bg-amber-500 mt-6 h-[3px] w-12 rounded-full"
        />
        <p className="text-ink-secondary mt-6 text-lg leading-relaxed">
          The Urban Poverty &amp; Business Initiative is a research program of
          the McKenna Center for Human Development and Global Business at the
          University of Notre Dame. We help partner cities run cohorts of
          entrepreneurs from adverse circumstances — and walk part of the road
          with them.
        </p>
      </div>
    </section>
  )
}

function Philosophy() {
  return (
    <section className="bg-cream-50 border-border border-b px-6 py-20">
      <div className="mx-auto max-w-3xl">
        <p
          className="text-ink-secondary mb-2 text-xs font-semibold uppercase"
          style={{
            letterSpacing: 'var(--tracking-eyebrow)',
            fontFamily: 'var(--font-sans)',
          }}
        >
          Our philosophy
        </p>
        <h2 className="font-display text-navy-900 max-w-2xl text-balance text-3xl font-bold sm:text-4xl">
          What we believe.
        </h2>
        <div
          aria-hidden="true"
          className="bg-amber-500 mt-5 h-[2px] w-10 rounded-full"
        />
        <blockquote className="text-ink-secondary mt-7 space-y-5 border-l-4 border-amber-500 pl-6 text-base leading-relaxed sm:text-lg">
          <p>
            <span className="text-ink font-semibold">
              There is a need to do more than simply enable people to survive
              when in poverty or adverse conditions.
            </span>{' '}
            We believe that the goal must be to eliminate poverty, and that
            entrepreneurship represents one vehicle for doing so. Further, we
            believe that anyone is capable of creating a sustainable
            enterprise.
          </p>
          <p>
            We approach entrepreneurship as a journey of many steps. Our
            purpose is to walk part of this journey hand-in-hand with
            entrepreneurs who come from adverse circumstances. We model the
            journey around eighty steps and believe that{' '}
            <span className="text-ink font-semibold">
              for every step we can help an individual take, the individual
              will take two more steps on their own.
            </span>
          </p>
          <p>
            We seek to level the playing field so that everyone can experience
            the empowering and transformative potential of entrepreneurship.
          </p>
        </blockquote>
        <p className="text-ink-muted mt-5 text-xs">
          — UPBI · Notre Dame ·{' '}
          <a
            href="https://upbi.org/our-philosophy/"
            className="text-amber-700 hover:text-amber-800 font-semibold"
            rel="noopener noreferrer"
          >
            view original
          </a>
        </p>
      </div>
    </section>
  )
}

function Professor() {
  return (
    <section className="border-border border-b px-6 py-20">
      <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-2 lg:items-start">
        <div>
          <Card className="bg-cream-100 border-border overflow-hidden">
            <div
              className="bg-navy-900 flex aspect-[4/5] items-center justify-center"
              aria-label={`Portrait of ${PROFESSOR.fullName} — placeholder`}
            >
              <p className="text-cream-50 px-6 text-center text-sm font-medium">
                Portrait of {PROFESSOR.fullName}
                <br />
                <span className="text-cream-200 text-xs">photo coming</span>
              </p>
            </div>
            <CardContent className="p-6">
              <p className="font-display text-navy-900 text-xl font-bold">
                {PROFESSOR.fullName}
              </p>
              <p className="text-ink-secondary mt-1 text-sm">
                Director, Urban Poverty &amp; Business Initiative
              </p>
              <p className="text-ink-muted mt-1 text-xs">
                McKenna Center for Human Development &amp; Global Business
                <br />
                Mendoza College of Business · University of Notre Dame
              </p>
              <div className="border-border mt-4 space-y-1 border-t pt-4 text-xs">
                <p>
                  <a
                    href={`mailto:${PROFESSOR.email}`}
                    className="text-amber-700 hover:text-amber-800 inline-flex items-center gap-1 font-semibold"
                  >
                    <Mail className="size-3" />
                    {PROFESSOR.email}
                  </a>
                </p>
                <p className="text-ink-muted">{PROFESSOR.phone}</p>
              </div>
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
            {PROFESSOR.fullName}.
          </h2>
          <div className="text-ink-secondary mt-6 space-y-5 text-base leading-relaxed">
            <p>
              Dr. Morris has spent decades studying entrepreneurship under
              adversity — what works, what doesn&apos;t, and why so much of
              the standard small-business advice fails entrepreneurs who
              didn&apos;t start with capital, networks, or family runway.
            </p>
            <p>
              His Stepwise Method is the framework behind UPBI: 80 activity
              steps that turn the messy, adaptive, emergent reality of
              starting a business into something workable. The 80 Steps
              Guide, published in English, Spanish, and Swahili, is now used
              by cohorts in {CITY_COUNT_AT_2025_MEETING}+ partner cities.
            </p>
            <p>
              Bio paragraph TBD — fuller research profile, list of
              publications, and the path that led to founding UPBI. Pending
              author interview.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="outline" size="sm">
              <Link href={'/research' as Route}>See the research</Link>
            </Button>
            <Button asChild variant="ghost" size="sm">
              <a href="https://mendoza.nd.edu" rel="noopener noreferrer">
                Mendoza College of Business <ArrowRight />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

function McKennaCenter() {
  return (
    <section className="bg-cream-50 border-border border-b px-6 py-20">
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
            The McKenna Center.
          </h2>
        </div>
        <div className="text-ink-secondary space-y-5 text-base leading-relaxed lg:col-span-3">
          <p>
            The McKenna Center for Human Development and Global Business is
            housed in the Mendoza College of Business at the University of
            Notre Dame. Its work focuses on small-business research and
            applied entrepreneurship programs that meet entrepreneurs where
            they actually live and work — including the South Bend
            Entrepreneurship and Adversity Program (SBEAP) and UPBI&apos;s
            international cohorts.
          </p>
          <p>
            Ignite is one of the Center&apos;s longest-running programs and
            the place where the Stepwise Method, the Financial Literacy
            curriculum, the 80 Steps Guide, and the eight-week bootcamp all
            live.
          </p>
          <div className="border-border bg-cream-100 mt-6 rounded-md border p-4 text-sm">
            <p className="text-ink font-semibold">
              {MCKENNA_ADDRESS.building}
            </p>
            <p className="text-ink-secondary mt-1 leading-relaxed">
              {MCKENNA_ADDRESS.street}
              <br />
              {MCKENNA_ADDRESS.city}, {MCKENNA_ADDRESS.region}{' '}
              {MCKENNA_ADDRESS.postal}
              <br />
              {MCKENNA_ADDRESS.country}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function BoyceAwards() {
  return (
    <section
      id="boyce-awards"
      className="border-border scroll-mt-20 border-b px-6 py-20"
    >
      <div className="mx-auto max-w-3xl text-center">
        <Award
          aria-hidden="true"
          className="text-gold-700 mx-auto size-8"
        />
        <p
          className="mt-4 text-xs font-semibold uppercase"
          style={{
            color: 'var(--color-gold-700)',
            letterSpacing: 'var(--tracking-eyebrow)',
            fontFamily: 'var(--font-sans)',
          }}
        >
          Recognition
        </p>
        <h2 className="font-display text-navy-900 mt-3 text-balance text-3xl font-bold sm:text-4xl">
          The Michael H. Boyce Awards.
        </h2>
        <p className="text-ink-secondary mt-5 max-w-2xl text-base leading-relaxed">
          Each year UPBI honors entrepreneurs who have walked the full
          journey of the 80 steps — the people who turned an idea, with no
          starting capital, into a sustainable enterprise. Recognition is
          chosen by the program team in consultation with each city&apos;s
          coordinator.
        </p>
        <div className="mt-7">
          <Button asChild variant="outline">
            <a
              href="https://upbi.org/toolkit/michael-h-boyce-awards/"
              rel="noopener noreferrer"
            >
              See the awards on upbi.org
              <ArrowRight />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}

function Principles() {
  return (
    <section className="bg-cream-50 border-border border-b px-6 py-20">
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
            <Card key={p.title} className="bg-cream-100 border-border">
              <CardContent className="p-7">
                <span className="text-amber-700 mb-2 inline-block text-xs font-semibold uppercase tracking-wide">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display text-navy-900 text-xl font-bold leading-snug">
                  {p.title}
                </h3>
                <p
                  className="text-ink-secondary mt-3 text-sm leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: p.body }}
                />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

function PartnerCities() {
  const cities = PARTNER_CITIES.filter((c) => c.status === 'active')
  return (
    <section
      id="partners"
      className="border-border scroll-mt-20 border-b px-6 py-20"
    >
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p
              className="text-ink-secondary mb-2 text-xs font-semibold uppercase"
              style={{
                letterSpacing: 'var(--tracking-eyebrow)',
                fontFamily: 'var(--font-sans)',
              }}
            >
              The network
            </p>
            <h2 className="font-display text-navy-900 text-balance text-3xl font-bold sm:text-4xl">
              Partner cities.
            </h2>
            <p className="text-ink-secondary mt-3 max-w-2xl text-base leading-relaxed">
              {CITY_COUNT_AT_2025_MEETING}+ partner cities attended the 2025
              Annual Meeting in Atlanta. Below is the public roster — full
              list pending verification with each local coordinator.
            </p>
          </div>
          <Button asChild variant="outline">
            <Link href={'/cities' as Route}>
              All cities <ArrowRight />
            </Link>
          </Button>
        </div>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {cities.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/cities/${c.slug}` as Route}
                className="bg-cream-50 border-border hover:border-border-strong focus-visible:outline-amber-500 flex items-center gap-3 rounded-md border p-4 transition focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <div className="bg-amber-100 text-amber-700 font-display flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-bold">
                  {c.name.slice(0, 1)}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-ink text-sm font-semibold">{c.name}</p>
                  <p className="text-ink-muted text-xs">
                    {c.region}, {c.country}
                  </p>
                </div>
                {c.at2025Meeting && (
                  <Badge variant="gold" className="shrink-0 text-[10px]">
                    2025 host
                  </Badge>
                )}
              </Link>
            </li>
          ))}
        </ul>
        <p className="text-ink-muted mt-8 text-sm">
          Don&apos;t see your city?{' '}
          <Link
            href={'/cities/bring-ignite-to-my-city' as Route}
            className="text-amber-700 hover:text-amber-800 font-semibold"
          >
            Bring Ignite to your city →
          </Link>
        </p>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-3xl text-center">
        <p
          className="text-ink-secondary mb-2 text-xs font-semibold uppercase"
          style={{
            letterSpacing: 'var(--tracking-eyebrow)',
            fontFamily: 'var(--font-sans)',
          }}
        >
          Talk to us
        </p>
        <h2 className="font-display text-navy-900 text-balance text-3xl font-bold sm:text-4xl">
          Questions? We read every message.
        </h2>
        <p className="text-ink-secondary mt-4 text-base leading-relaxed">
          Different inboxes for different things — pick the one that fits
          and we&apos;ll get back within two business days.
        </p>
        <div className="mt-7">
          <Button asChild size="lg">
            <Link href={'/contact' as Route}>
              Send a note <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
