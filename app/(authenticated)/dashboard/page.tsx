import type { Metadata } from 'next'
import Link from 'next/link'
import type { Route } from 'next'
import { STEPS, STAGES, getStep } from '@/lib/data/steps'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Sparkles,
  ListChecks,
  ChevronRight,
  MessageCircle,
  Users,
  ArrowRight,
} from '@/components/ui/icons'

export const metadata: Metadata = { title: 'Dashboard' }

// Stub current state — replaced with Supabase query in Phase 4 proper.
const CURRENT_STEP = 28
const COMPLETED = 22 // out of 80
const COHORT_MEDIAN = 31

export default function DashboardPage() {
  const current = getStep(CURRENT_STEP)!
  const next = getStep(CURRENT_STEP + 1)
  const milestoneNext = STEPS.find(
    (s) => s.number >= CURRENT_STEP && s.isMilestone,
  )

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-10">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p
            className="text-ink-secondary mb-2 text-xs font-semibold uppercase"
            style={{
              letterSpacing: 'var(--tracking-eyebrow)',
              fontFamily: 'var(--font-sans)',
            }}
          >
            Welcome back
          </p>
          <h1 className="font-display text-navy-900 text-3xl font-bold sm:text-4xl">
            Your operating system.
          </h1>
        </div>
        <Badge variant="amber" className="text-sm">
          Step {CURRENT_STEP} · {STAGES[current.stage].label}
        </Badge>
      </header>

      <TodaysFocus current={current} milestoneNext={milestoneNext} />

      <div className="grid gap-6 lg:grid-cols-3">
        <ContinueCard current={current} next={next} />
        <ProgressCard />
        <CohortCard />
      </div>

      <FinancialGuideCard />
    </div>
  )
}

function TodaysFocus({
  current,
  milestoneNext,
}: {
  current: NonNullable<ReturnType<typeof getStep>>
  milestoneNext: ReturnType<typeof getStep>
}) {
  return (
    <Card className="border-amber-200 bg-amber-50/60">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Sparkles
            aria-hidden="true"
            className="text-amber-700 size-4"
          />
          <CardTitle className="text-lg">Today&apos;s focus</CardTitle>
        </div>
        <CardDescription className="text-ink-secondary text-base">
          Pick up Step {current.number}.{' '}
          <span className="text-ink font-semibold">{current.title}</span>.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="bg-cream-50 border-border rounded-md border p-4">
          <p className="text-ink-secondary text-sm leading-relaxed">
            {milestoneNext && milestoneNext.number !== current.number ? (
              <>
                Three steps until the next milestone — Step{' '}
                <span className="text-ink font-semibold">
                  {milestoneNext.number}: {milestoneNext.title}
                </span>
                . Keep moving.
              </>
            ) : (
              <>
                You&apos;re on a milestone step. Take your time — these are
                the moments that compound.
              </>
            )}
          </p>
        </div>
      </CardContent>
      <CardFooter className="gap-3">
        <Button asChild>
          <Link href={`/steps/${current.number}` as Route}>
            Open Step {current.number}
            <ArrowRight />
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href={'/guide' as Route}>
            <MessageCircle />
            Ask the Guide about this
          </Link>
        </Button>
      </CardFooter>
    </Card>
  )
}

function ContinueCard({
  current,
  next,
}: {
  current: NonNullable<ReturnType<typeof getStep>>
  next: ReturnType<typeof getStep>
}) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <ChevronRight aria-hidden="true" className="text-navy-900 size-4" />
          <CardTitle className="text-base">Current step</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-amber-700 text-xs font-semibold uppercase tracking-wide">
          Step {current.number}
        </p>
        <p className="font-display text-navy-900 text-lg font-bold leading-snug">
          {current.title}
        </p>
        {next && (
          <p className="text-ink-muted text-xs">
            Next up: Step {next.number} — {next.title}
          </p>
        )}
      </CardContent>
      <CardFooter>
        <Button asChild variant="ghost" size="sm">
          <Link href={`/steps/${current.number}` as Route}>
            Continue <ChevronRight />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  )
}

function ProgressCard() {
  const pct = Math.round((COMPLETED / STEPS.length) * 100)
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <ListChecks
            aria-hidden="true"
            className="text-navy-900 size-4"
          />
          <CardTitle className="text-base">Your progress</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-baseline gap-2">
          <p
            className="font-display text-navy-900 text-4xl font-bold"
            style={{ letterSpacing: '-0.03em' }}
          >
            {COMPLETED}
          </p>
          <p className="text-ink-muted text-sm">/ {STEPS.length} steps</p>
        </div>
        <div className="bg-cream-300 h-1.5 overflow-hidden rounded-full">
          <div
            className="bg-amber-500 h-full transition-all"
            style={{ width: `${pct}%` }}
            aria-hidden="true"
          />
        </div>
        <p className="text-ink-muted text-xs">
          {pct}% complete · {STEPS.length - COMPLETED} remaining
        </p>
      </CardContent>
      <CardFooter>
        <Button asChild variant="ghost" size="sm">
          <Link href={'/progress' as Route}>
            See your journey <ChevronRight />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  )
}

function CohortCard() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Users aria-hidden="true" className="text-navy-900 size-4" />
          <CardTitle className="text-base">Your cohort</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-ink-secondary text-sm leading-relaxed">
          Cohort median:{' '}
          <span className="text-ink font-semibold">
            Step {COHORT_MEDIAN}
          </span>
          .
        </p>
        <p className="text-ink-muted text-xs leading-relaxed">
          Three entrepreneurs in your cohort hit a milestone this week — no
          rankings, just shared progress.
        </p>
      </CardContent>
      <CardFooter>
        <Button asChild variant="ghost" size="sm">
          <Link href={'/cohort' as Route}>
            View cohort <ChevronRight />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  )
}

function FinancialGuideCard() {
  return (
    <Card className="bg-navy-900 border-navy-800 overflow-hidden">
      <CardContent className="p-8 sm:p-10">
        <div className="grid gap-6 lg:grid-cols-3 lg:items-center">
          <div className="lg:col-span-2">
            <p
              className="mb-2 text-xs font-semibold uppercase"
              style={{
                color: 'var(--color-gold-500)',
                letterSpacing: 'var(--tracking-eyebrow)',
                fontFamily: 'var(--font-sans)',
              }}
            >
              Financial Guide
            </p>
            <h2 className="font-display text-cream-50 text-2xl font-bold sm:text-3xl">
              Stuck on the current step?
            </h2>
            <p className="text-cream-200 mt-3 text-sm leading-relaxed">
              The Guide knows [PROFESSOR NAME]&apos;s lectures and your
              progress. Ask it anything about your business — it will cite the
              step it learned from.
            </p>
          </div>
          <div className="flex lg:justify-end">
            <Button asChild size="lg">
              <Link href={'/guide' as Route}>
                <MessageCircle />
                Open the Guide
              </Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
