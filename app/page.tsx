import Link from 'next/link'
import type { Route } from 'next'
import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { STAGES, MILESTONES } from '@/lib/data/steps'
import { ArrowRight, BookOpen, MessageCircle, TrendingUp } from '@/components/ui/icons'

export const metadata = {
  title: 'UPBI Ignite — An operating system for entrepreneurs',
  description:
    "Built on [PROFESSOR NAME]'s 80-step curriculum at the University of Notre Dame. Personalized to where your business actually is.",
}

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="bg-cream-100">
        <Hero />
        <Outcomes />
        <CurriculumPreview />
        <NamedExpert />
        <HowItWorks />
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
          Notre Dame · McKenna Center for Human Development
        </p>
        <h1
          className="font-display text-navy-900 max-w-3xl text-balance font-bold"
          style={{
            fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
            lineHeight: '1.05',
            letterSpacing: '-0.02em',
          }}
        >
          Eighty steps. One operating system for your business.
        </h1>
        <div
          aria-hidden="true"
          className="mt-7 h-[3px] w-14 rounded-full bg-amber-500"
        />
        <p className="text-ink-secondary mt-7 max-w-2xl text-lg leading-relaxed sm:text-xl">
          Built on{' '}
          <span className="text-ink font-semibold">[PROFESSOR NAME]</span>
          &apos;s curriculum at Notre Dame and grounded in{' '}
          <span className="text-ink font-semibold">400+ entrepreneurs</span>{' '}
          across <span className="text-ink font-semibold">~73 cities</span>.
          Ignite knows where you are in your business — and what to do next.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Button asChild size="lg">
            <Link href={'/apply' as Route}>
              Apply to the cohort
              <ArrowRight />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href={'/programs' as Route}>Browse the 80 steps</Link>
          </Button>
        </div>
        <p className="text-ink-muted mt-8 text-sm">
          Currently active in cities across the U.S., Latin America, and East
          Africa.
        </p>
      </div>
    </section>
  )
}

function Outcomes() {
  const stats = [
    {
      value: '400+',
      label: 'Entrepreneurs guided through the program',
      note: 'lifetime cohort',
    },
    {
      value: '~73',
      label: 'Cities where Ignite alumni are operating today',
      note: 'across three continents',
    },
    {
      value: '2.3×',
      label: 'Average Year-1 revenue growth among graduates',
      note: '/* TODO: verify metric source */',
    },
  ]
  return (
    <section className="border-border border-t bg-cream-50 px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <p
          className="text-ink-secondary mb-2 text-xs font-semibold uppercase"
          style={{
            letterSpacing: 'var(--tracking-eyebrow)',
            fontFamily: 'var(--font-sans)',
          }}
        >
          Outcomes
        </p>
        <h2 className="font-display text-navy-900 max-w-2xl text-3xl font-bold sm:text-4xl">
          Earned, not promised.
        </h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {stats.map((s) => (
            <Card key={s.value} className="border-border bg-cream-100">
              <CardContent className="p-8">
                <div
                  className="font-display text-navy-900 text-5xl font-bold"
                  style={{ letterSpacing: '-0.03em' }}
                >
                  {s.value}
                </div>
                <p className="text-ink mt-3 text-base font-medium leading-snug">
                  {s.label}
                </p>
                <p className="text-ink-muted mt-2 text-xs">{s.note}</p>
              </CardContent>
            </Card>
          ))}
        </div>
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
          The curriculum
        </p>
        <h2 className="font-display text-navy-900 max-w-2xl text-balance text-3xl font-bold sm:text-4xl">
          A curriculum, not a checklist.
        </h2>
        <p className="text-ink-secondary mt-5 max-w-2xl text-lg leading-relaxed">
          The 80 Steps to Sustainability cover everything from your first idea
          to a stable, profitable business — organized across three stages.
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
          {MILESTONES.length} of the 80 steps are celebrated as milestones.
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
            [PROFESSOR NAME]&apos;s research, in your business.
          </h2>
          <div className="bg-amber-500 mt-5 h-[2px] w-10 rounded-full" />
          <div className="text-ink-secondary mt-6 space-y-4 text-base leading-relaxed">
            <p>
              For over a decade, [PROFESSOR NAME] has studied what actually
              makes small businesses survive their first three years — the
              ones that don&apos;t close, the ones that hire their first
              employee, the ones that reach stable revenue.
            </p>
            <p>
              The 80 steps come from that research. They aren&apos;t a
              motivational checklist — they&apos;re a sequence informed by
              hundreds of entrepreneurs who&apos;ve walked the same road, with
              the order chosen because the early steps make the later steps
              possible.
            </p>
            <p>
              Ignite turns that body of research into a daily companion: it
              knows where you are, what you&apos;re ready for next, and how to
              ask for help when you&apos;re stuck.
            </p>
          </div>
        </div>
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
              <p className="text-ink-muted mt-1 text-xs">University of Notre Dame</p>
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
      title: 'Onboard conversationally.',
      body:
        'No 30-field form. Ignite asks where you are in your business, captures the basics, and places you in the right starting step.',
    },
    {
      icon: BookOpen,
      title: 'Follow your personalized step path.',
      body:
        'Each step shows you what to read, what to do, and what to come back with — paced to your stage, not to a class calendar.',
    },
    {
      icon: TrendingUp,
      title: 'Ask the Financial Guide anything.',
      body:
        "When you're stuck, the Guide answers grounded in [PROFESSOR NAME]'s lectures — with a citation back to the step it came from.",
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
              <p className="text-ink-secondary mt-3 text-sm leading-relaxed">
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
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
          The next cohort
        </p>
        <h2
          className="font-display text-cream-50 text-balance text-4xl font-bold sm:text-5xl"
          style={{ letterSpacing: '-0.02em' }}
        >
          Build your business with people who&apos;ve already done it.
        </h2>
        <p className="text-cream-200 mx-auto mt-5 max-w-xl text-lg leading-relaxed">
          Applications take about 5 minutes. We review every one — usually
          within a week.
        </p>
        <div className="mt-9">
          <Button asChild size="lg">
            <Link href={'/apply' as Route}>
              Start your application
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
