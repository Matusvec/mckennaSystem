import Link from 'next/link'
import type { Route } from 'next'
import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowRight } from '@/components/ui/icons'

export const metadata = {
  title: 'Mentors — UPBI Ignite',
  description:
    "Mentors who've actually built things. Become one, or get matched with one.",
}

const MENTOR_PLACEHOLDERS = Array.from({ length: 6 }).map((_, i) => ({
  name: '[Mentor name]',
  industry: '[Industry]',
  specialty: '[1-line specialty — e.g., "Helped 20+ early-stage food businesses negotiate first co-packer contracts."]',
  city: '[City]',
  key: i,
}))

export default function MentorsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="bg-cream-100">
        <Hero />
        <Intro />
        <BecomeMentor />
        <MentorGrid />
        <Footnote />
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
          The mentor network
        </p>
        <h1
          className="font-display text-navy-900 text-balance font-bold"
          style={{
            fontSize: 'clamp(2.25rem, 5vw, 3.75rem)',
            lineHeight: '1.05',
            letterSpacing: '-0.02em',
          }}
        >
          Mentors who&apos;ve actually built things.
        </h1>
        <div
          aria-hidden="true"
          className="bg-amber-500 mt-6 h-[3px] w-12 rounded-full"
        />
        <p className="text-ink-secondary mt-6 text-lg leading-relaxed">
          Every Ignite entrepreneur gets matched with an experienced operator
          who has already lived through what they&apos;re about to. No
          executive coaches who&apos;ve never made payroll. Real builders only.
        </p>
      </div>
    </section>
  )
}

function Intro() {
  return (
    <section className="bg-cream-50 border-border border-b px-6 py-16">
      <div className="text-ink-secondary mx-auto max-w-3xl space-y-5 text-base leading-relaxed">
        <p>
          Our mentor pool is curated, not crowdsourced. Each member has built,
          scaled, or sold at least one business — and has agreed to a clear
          time commitment: a structured 4-hour engagement during the
          entrepreneur&apos;s active stage, plus availability for unscheduled
          questions in chat.
        </p>
        <p>
          Matching happens through the program — when an entrepreneur asks
          for help with a specific step, the coordinator routes them to the
          mentor whose industry and stage best fit. Entrepreneurs don&apos;t
          have to find or message mentors directly.
        </p>
      </div>
    </section>
  )
}

function BecomeMentor() {
  return (
    <section className="border-border border-b px-6 py-20">
      <div className="mx-auto max-w-3xl">
        <Card className="bg-navy-900 border-navy-800 overflow-hidden">
          <CardContent className="p-10 text-center sm:p-14">
            <p
              className="mb-3 text-xs font-semibold uppercase"
              style={{
                color: 'var(--color-gold-500)',
                letterSpacing: 'var(--tracking-eyebrow)',
                fontFamily: 'var(--font-sans)',
              }}
            >
              For experienced operators
            </p>
            <h2 className="font-display text-cream-50 text-balance text-3xl font-bold sm:text-4xl">
              Become a mentor.
            </h2>
            <p className="text-cream-200 mx-auto mt-4 max-w-xl text-base leading-relaxed">
              If you&apos;ve built or scaled a business and want to give the
              next group a real shot, we&apos;d like to talk. We&apos;ll match
              you with one or two entrepreneurs whose business looks like
              yours did three years ago.
            </p>
            <div className="mt-8">
              <Button asChild size="lg">
                <Link href={'/contact' as Route}>
                  Get in touch
                  <ArrowRight />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

function MentorGrid() {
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
          The current pool
        </p>
        <h2 className="font-display text-navy-900 max-w-2xl text-balance text-3xl font-bold sm:text-4xl">
          A small group, by design.
        </h2>
        <p className="text-ink-secondary mt-5 max-w-2xl text-base leading-relaxed">
          We&apos;d rather have ten mentors who genuinely answer their texts
          than a hundred who don&apos;t.
        </p>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {MENTOR_PLACEHOLDERS.map((m) => (
            <Card
              key={m.key}
              className="bg-cream-100 border-border hover:shadow-warm-md transition-shadow"
            >
              <CardContent className="p-6">
                <div
                  className="bg-cream-300 mb-4 flex aspect-square w-16 items-center justify-center rounded-full"
                  aria-hidden="true"
                >
                  <span className="text-navy-900 font-display text-2xl font-bold">
                    {String.fromCharCode(65 + m.key)}
                  </span>
                </div>
                <p className="font-display text-navy-900 text-lg font-bold">
                  {m.name}
                </p>
                <p className="text-amber-700 mt-0.5 text-xs font-semibold uppercase tracking-wide">
                  {m.industry} · {m.city}
                </p>
                <p className="text-ink-secondary mt-4 text-sm leading-relaxed">
                  {m.specialty}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

function Footnote() {
  return (
    <section className="px-6 py-12">
      <p className="text-ink-muted mx-auto max-w-2xl text-center text-sm">
        Mentor matching launches with the next cohort. If you&apos;re an
        accepted Ignite participant, you&apos;ll see your matched mentor in
        your dashboard once the program begins.
      </p>
    </section>
  )
}
