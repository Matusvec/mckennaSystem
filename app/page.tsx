import Link from 'next/link'
import type { Route } from 'next'
import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { STAGES, MILESTONES } from '@/lib/data/steps'
import { PROFESSOR } from '@/lib/data/contacts'
import { CITY_COUNT_AT_2025_MEETING } from '@/lib/data/cities'
import {
  ArrowRight,
  BookOpen,
  MessageCircle,
  TrendingUp,
  Award,
} from '@/components/ui/icons'

export const metadata = {
  title: 'UPBI Ignite — Build a business that lasts',
  description:
    "Dr. Michael H. Morris's 80-step curriculum, turned into the daily operating system that walks with you from idea to sustainable revenue.",
}

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="bg-cream-100">
        <Hero />
        <PhilosophyStrip />
        <CurriculumPreview />
        <NamedExpert />
        <HowItWorks />
        <ProgramFacts />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  )
}

function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pt-24 pb-20 sm:pt-32 sm:pb-28">
      <div className="mx-auto max-w-5xl">
        <p
          className="mb-6 text-xs font-semibold uppercase"
          style={{
            color: 'var(--color-gold-700)',
            letterSpacing: 'var(--tracking-eyebrow)',
            fontFamily: 'var(--font-sans)',
          }}
        >
          Urban Poverty &amp; Business Initiative · Notre Dame
        </p>
        <h1
          className="font-display text-navy-900 max-w-3xl text-balance font-bold"
          style={{
            fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
            lineHeight: '1.05',
            letterSpacing: '-0.02em',
          }}
        >
          Build a business{' '}
          <span style={{ fontStyle: 'italic' }}>that lasts</span>.
        </h1>
        <div
          aria-hidden="true"
          className="mt-7 h-[3px] w-14 rounded-full bg-amber-500"
        />
        <p className="text-ink-secondary mt-7 max-w-2xl text-lg leading-relaxed sm:text-xl">
          Eighty steps, walked alongside coordinators and mentors who&apos;ve
          done it before — grounded in {PROFESSOR.shortName}&apos;s research
          at the McKenna Center for Human Development, free to enrolled
          entrepreneurs in {CITY_COUNT_AT_2025_MEETING}+ partner cities.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Button asChild size="lg">
            <Link href={'/apply' as Route}>
              Apply to the next cohort
              <ArrowRight />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href={'/programs' as Route}>Browse the 80 steps</Link>
          </Button>
          <Button asChild size="lg" variant="ghost">
            <Link href={'/cities/bring-ignite-to-my-city' as Route}>
              Bring Ignite to your city
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

function PhilosophyStrip() {
  return (
    <section className="bg-navy-900 px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-4xl text-center">
        <p
          className="mb-5 text-xs font-semibold uppercase"
          style={{
            color: 'var(--color-gold-500)',
            letterSpacing: 'var(--tracking-eyebrow)',
            fontFamily: 'var(--font-sans)',
          }}
        >
          Why we built this
        </p>
        <blockquote
          className="font-display text-cream-50 text-balance text-2xl font-semibold leading-snug sm:text-3xl md:text-4xl"
          style={{ letterSpacing: '-0.01em' }}
        >
          “Poverty is not a characteristic of a person, but rather, their
          situation.”
        </blockquote>
        <p className="text-cream-200 mx-auto mt-6 max-w-2xl text-base leading-relaxed sm:text-lg">
          Anyone is capable of creating a sustainable enterprise. Our purpose
          is to walk part of that journey hand-in-hand with entrepreneurs who
          come from adverse circumstances — and for every step we help an
          individual take, they take two more on their own.
        </p>
        <p className="text-cream-300 mt-5 text-xs">
          — UPBI philosophy · Notre Dame
        </p>
      </div>
    </section>
  )
}

function CurriculumPreview() {
  const items: { stage: keyof typeof STAGES; href: string }[] = [
    { stage: 'planning', href: '/programs#planning' },
    { stage: 'launch', href: '/programs#launch' },
    { stage: 'stabilization', href: '/programs#stabilization' },
  ]
  return (
    <section className="border-border border-t px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <p
          className="text-ink-secondary mb-2 text-xs font-semibold uppercase"
          style={{
            letterSpacing: 'var(--tracking-eyebrow)',
            fontFamily: 'var(--font-sans)',
          }}
        >
          The Stepwise Method
        </p>
        <h2 className="font-display text-navy-900 max-w-2xl text-balance text-3xl font-bold sm:text-4xl">
          80 steps. Three stages. Ten-plus months of walking together.
        </h2>
        <p className="text-ink-secondary mt-5 max-w-2xl text-lg leading-relaxed">
          Most plans skip ahead. We don&apos;t. Each step puts a building
          block in place — strong enough to carry the next one.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map(({ stage, href }) => {
            const s = STAGES[stage]
            return (
              <Link
                key={stage}
                href={href as Route}
                className="group bg-cream-50 border-border hover:border-border-strong hover:shadow-warm-md focus-visible:outline-amber-500 block rounded-lg border p-7 transition focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <p className="text-amber-700 mb-1 text-xs font-semibold uppercase tracking-wide">
                  Stage {Object.keys(STAGES).indexOf(stage) + 1}
                </p>
                <h3 className="font-display text-navy-900 text-2xl font-bold">
                  {s.label}
                </h3>
                <p className="text-ink-muted mt-1 text-sm">
                  Steps {s.range[0]}–{s.range[1]}
                </p>
                <div className="my-5 h-px bg-amber-500/30" />
                <p className="text-ink-secondary text-sm leading-relaxed">
                  {s.description}
                </p>
                <span className="text-navy-900 mt-6 inline-flex items-center gap-1 text-sm font-semibold group-hover:text-amber-700">
                  See the steps <ArrowRight className="size-3.5" />
                </span>
              </Link>
            )
          })}
        </div>
        <p className="text-ink-muted mt-8 text-sm">
          {MILESTONES.length} of the 80 steps are celebrated as stage
          graduations.{' '}
          <Link
            href={'/programs' as Route}
            className="text-amber-700 hover:text-amber-800 font-semibold"
          >
            See the full list →
          </Link>
        </p>
      </div>
    </section>
  )
}

function NamedExpert() {
  return (
    <section className="bg-cream-50 border-border border-t px-6 py-24">
      <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <p
            className="text-ink-secondary mb-2 text-xs font-semibold uppercase"
            style={{
              letterSpacing: 'var(--tracking-eyebrow)',
              fontFamily: 'var(--font-sans)',
            }}
          >
            Earned authority
          </p>
          <h2 className="font-display text-navy-900 max-w-md text-balance text-3xl font-bold sm:text-4xl">
            {PROFESSOR.shortName}&apos;s research, in your business.
          </h2>
          <div className="bg-amber-500 mt-5 h-[2px] w-10 rounded-full" />
          <div className="text-ink-secondary mt-6 space-y-4 text-base leading-relaxed">
            <p>
              {PROFESSOR.fullName} has spent his career studying what
              actually moves entrepreneurs from idea to sustainable revenue
              — especially entrepreneurs who started without capital,
              networks, or family runway.
            </p>
            <p>
              The 80 Steps to Sustainability are the durable framework that
              came out of that work, refined across cohorts in over thirty
              partner cities. The Stepwise Method, the Profit Model, the
              guerrilla-marketing toolkit, the eight-week bootcamp — all of
              it ladders up to one belief: the order of the work matters as
              much as the work itself.
            </p>
            <p>
              Ignite turns that body of research into a daily companion. It
              knows where you are, what you&apos;re ready for, and how to
              ask for help when you&apos;re stuck.
            </p>
          </div>
          <div className="mt-8">
            <Button asChild variant="outline">
              <Link href={'/research' as Route}>
                See the research <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
        <div>
          <Card className="bg-cream-100 border-border overflow-hidden">
            <div
              className="bg-navy-900 flex aspect-[4/5] items-center justify-center"
              aria-label={`Portrait photo of ${PROFESSOR.fullName} — placeholder`}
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
                Director, UPBI · McKenna Center for Human Development &amp;
                Global Business
              </p>
              <p className="text-ink-muted mt-1 text-xs">
                Mendoza College of Business · University of Notre Dame
              </p>
              <div className="border-border mt-4 border-t pt-4">
                <p className="text-ink-muted text-xs">
                  <a
                    href={`mailto:${PROFESSOR.email}`}
                    className="text-amber-700 hover:text-amber-800 font-semibold"
                  >
                    {PROFESSOR.email}
                  </a>{' '}
                  · {PROFESSOR.phone}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

function HowItWorks() {
  const steps = [
    {
      icon: MessageCircle,
      title: 'Onboard in three minutes.',
      body:
        "No 30-field form. The Guide asks where you are, captures the basics, and places you on the right step — not the first step.",
    },
    {
      icon: BookOpen,
      title: 'Walk the 80 steps with your coordinator.',
      body:
        'Each step gives you the lecture, the worksheet, and one specific outcome to come back with. Your coordinator logs what you cover — you don&apos;t fill out a survey.',
    },
    {
      icon: TrendingUp,
      title: 'Ask the Financial Guide anything.',
      body:
        "Stuck on pricing, cash flow, hiring? The Guide answers grounded in Dr. Morris's lectures — and shows you the step it learned from.",
    },
  ]
  return (
    <section className="border-border border-t px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <p
          className="text-ink-secondary mb-2 text-xs font-semibold uppercase"
          style={{
            letterSpacing: 'var(--tracking-eyebrow)',
            fontFamily: 'var(--font-sans)',
          }}
        >
          How it works
        </p>
        <h2 className="font-display text-navy-900 max-w-2xl text-balance text-3xl font-bold sm:text-4xl">
          Three habits, one operating system.
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <div
              key={s.title}
              className="bg-cream-50 border-border rounded-lg border p-7"
            >
              <div className="text-amber-700 mb-2 text-xs font-semibold uppercase tracking-wide">
                Habit {i + 1}
              </div>
              <s.icon className="text-navy-900 mb-3 size-6" />
              <h3 className="font-display text-navy-900 text-xl font-bold">
                {s.title}
              </h3>
              <p
                className="text-ink-secondary mt-3 text-sm leading-relaxed"
                dangerouslySetInnerHTML={{ __html: s.body }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProgramFacts() {
  return (
    <section className="bg-cream-50 border-border border-t px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Fact
            value={`${CITY_COUNT_AT_2025_MEETING}+`}
            label="Partner cities"
            note="Across the U.S., Latin America, and East Africa"
          />
          <Fact
            value="10+"
            label="Months per cohort"
            note="Eight-week bootcamp plus on-the-job walkthrough"
          />
          <Fact
            value="80"
            label="Activity steps"
            note="Each with a specific, completable outcome"
          />
          <Fact
            value="17"
            label="Lecture videos"
            note="Dr. Morris's intro track on the entrepreneurial mindset"
          />
        </div>
        <Card className="mt-8 border-amber-200 bg-amber-50/60">
          <CardContent className="p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Award
                  aria-hidden="true"
                  className="text-gold-700 size-5"
                />
                <div>
                  <p className="text-navy-900 text-sm font-semibold uppercase tracking-wide">
                    The Michael H. Boyce Awards
                  </p>
                  <p className="text-ink-secondary mt-1 text-sm">
                    Annual recognition for entrepreneurs who&apos;ve made the
                    full journey across the 80 steps.
                  </p>
                </div>
              </div>
              <Button asChild variant="ghost" size="sm">
                <Link href={'/about#boyce-awards' as Route}>
                  Learn more <ArrowRight />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

function Fact({
  value,
  label,
  note,
}: {
  value: string
  label: string
  note: string
}) {
  return (
    <div className="bg-cream-100 border-border rounded-lg border p-5">
      <p
        className="font-display text-navy-900 text-4xl font-bold"
        style={{ letterSpacing: '-0.03em' }}
      >
        {value}
      </p>
      <p className="text-ink mt-2 text-sm font-semibold">{label}</p>
      <p className="text-ink-muted mt-1 text-xs leading-relaxed">{note}</p>
    </div>
  )
}

function FinalCta() {
  return (
    <section className="bg-navy-900 px-6 py-24">
      <div className="mx-auto max-w-3xl text-center">
        <p
          className="mb-2 text-xs font-semibold uppercase"
          style={{
            color: 'var(--color-gold-500)',
            letterSpacing: 'var(--tracking-eyebrow)',
            fontFamily: 'var(--font-sans)',
          }}
        >
          Two ways in
        </p>
        <h2
          className="font-display text-cream-50 text-balance text-4xl font-bold sm:text-5xl"
          style={{ letterSpacing: '-0.02em' }}
        >
          For entrepreneurs and for cities.
        </h2>
        <p className="text-cream-200 mx-auto mt-5 max-w-xl text-lg leading-relaxed">
          If you&apos;re an entrepreneur in one of our partner cities, apply
          to the next cohort. If you&apos;re leading a city program that
          wants to host UPBI, talk to {PROFESSOR.shortName} directly.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg">
            <Link href={'/apply' as Route}>
              Apply as an entrepreneur
              <ArrowRight />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href={'/cities/bring-ignite-to-my-city' as Route}>
              Bring Ignite to my city
            </Link>
          </Button>
        </div>
        <p className="text-cream-300 mt-6 text-xs">
          <Badge variant="muted" className="mr-1 text-[10px]">
            Free
          </Badge>
          UPBI is a research program of the McKenna Center. Always free to
          enrolled entrepreneurs.
        </p>
      </div>
    </section>
  )
}
