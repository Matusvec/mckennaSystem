import type { Metadata } from 'next'
import Link from 'next/link'
import type { Route } from 'next'
import { STEPS, STAGES, type Stage } from '@/lib/data/steps'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Award, Sparkles, ArrowRight } from '@/components/ui/icons'

export const metadata: Metadata = { title: 'Your cohort' }

// Stub cohort data — replaced with Supabase aggregates in Phase 7 proper.
// Intentionally anonymous and unordered: no rank, no leaderboard.
const COHORT = {
  name: 'Cohort 23 · Spring 2026',
  members: 18,
  median_step: 31,
  stage_distribution: {
    planning: 3,
    launch: 11,
    stabilization: 4,
  } as Record<Stage, number>,
  recent_milestones: [
    { step_number: 28 },
    { step_number: 28 },
    { step_number: 48 },
  ],
  recent_activity: [
    { kind: 'completion', step_number: 24 },
    { kind: 'completion', step_number: 35 },
    { kind: 'milestone', step_number: 28 },
    { kind: 'completion', step_number: 12 },
    { kind: 'milestone', step_number: 48 },
    { kind: 'completion', step_number: 61 },
    { kind: 'completion', step_number: 9 },
    { kind: 'completion', step_number: 33 },
  ] as { kind: 'completion' | 'milestone'; step_number: number }[],
}

export default function CohortPage() {
  const totalStages =
    COHORT.stage_distribution.planning +
    COHORT.stage_distribution.launch +
    COHORT.stage_distribution.stabilization

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <header className="mb-8">
        <p
          className="text-ink-secondary mb-1 text-xs font-semibold uppercase"
          style={{
            letterSpacing: 'var(--tracking-eyebrow)',
            fontFamily: 'var(--font-sans)',
          }}
        >
          Your cohort
        </p>
        <h1 className="font-display text-navy-900 text-3xl font-bold sm:text-4xl">
          {COHORT.name}.
        </h1>
        <p className="text-ink-secondary mt-2 text-sm leading-relaxed">
          Eighteen entrepreneurs moving together. No rankings, no
          leaderboards — just shared progress.
        </p>
        <div
          aria-hidden="true"
          className="bg-amber-500 mt-4 h-[3px] w-12 rounded-full"
        />
      </header>

      <section className="mb-8 grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-5">
            <p className="text-ink-secondary text-xs font-semibold uppercase tracking-wide">
              Cohort members
            </p>
            <p
              className="font-display text-navy-900 mt-2 text-3xl font-bold"
              style={{ letterSpacing: '-0.03em' }}
            >
              {COHORT.members}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <p className="text-ink-secondary text-xs font-semibold uppercase tracking-wide">
              Median step
            </p>
            <p
              className="font-display text-navy-900 mt-2 text-3xl font-bold"
              style={{ letterSpacing: '-0.03em' }}
            >
              Step {COHORT.median_step}
            </p>
            <p className="text-ink-muted mt-1 text-xs">
              {STAGES[STEPS[COHORT.median_step - 1].stage].label} stage
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <p className="text-ink-secondary text-xs font-semibold uppercase tracking-wide">
              Milestones this week
            </p>
            <p
              className="font-display text-gold-700 mt-2 text-3xl font-bold"
              style={{ letterSpacing: '-0.03em' }}
            >
              {COHORT.recent_milestones.length}
            </p>
            <p className="text-ink-muted mt-1 text-xs">
              Steps {COHORT.recent_milestones.map((m) => m.step_number).join(', ')}
            </p>
          </CardContent>
        </Card>
      </section>

      <section className="mb-10">
        <h2 className="font-display text-navy-900 mb-4 text-xl font-bold">
          Where the cohort is.
        </h2>
        <div className="bg-cream-50 border-border rounded-lg border p-5">
          <div className="bg-cream-300 flex h-3 overflow-hidden rounded-full">
            {(['planning', 'launch', 'stabilization'] as Stage[]).map((s, i) => {
              const pct = (COHORT.stage_distribution[s] / totalStages) * 100
              const color =
                i === 0
                  ? 'bg-amber-300'
                  : i === 1
                    ? 'bg-amber-500'
                    : 'bg-amber-700'
              return (
                <div
                  key={s}
                  className={color}
                  style={{ width: `${pct}%` }}
                  aria-label={`${COHORT.stage_distribution[s]} in ${STAGES[s].label}`}
                />
              )
            })}
          </div>
          <ul className="mt-4 grid gap-2 sm:grid-cols-3">
            {(['planning', 'launch', 'stabilization'] as Stage[]).map((s, i) => {
              const color =
                i === 0
                  ? 'bg-amber-300'
                  : i === 1
                    ? 'bg-amber-500'
                    : 'bg-amber-700'
              return (
                <li
                  key={s}
                  className="flex items-center gap-2 text-sm"
                >
                  <span
                    aria-hidden="true"
                    className={`${color} block size-3 rounded-full`}
                  />
                  <span className="text-ink-secondary">
                    {STAGES[s].label}:{' '}
                    <span className="text-ink font-semibold">
                      {COHORT.stage_distribution[s]}
                    </span>
                  </span>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="font-display text-navy-900 mb-4 text-xl font-bold">
          Recent activity.
        </h2>
        <p className="text-ink-secondary mb-5 text-sm">
          Anonymous on purpose. You see what your cohort is working on, not
          who&apos;s ahead.
        </p>
        <ul className="space-y-2">
          {COHORT.recent_activity.map((event, idx) => {
            const step = STEPS[event.step_number - 1]
            return (
              <li
                key={idx}
                className="bg-cream-50 border-border flex items-start gap-3 rounded-md border p-4"
              >
                {event.kind === 'milestone' ? (
                  <Award
                    aria-hidden="true"
                    className="text-gold-700 mt-0.5 size-4 shrink-0"
                  />
                ) : (
                  <Sparkles
                    aria-hidden="true"
                    className="text-amber-700 mt-0.5 size-4 shrink-0"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <p className="text-ink text-sm">
                    {event.kind === 'milestone' ? (
                      <>
                        Someone in your cohort hit a milestone:{' '}
                        <span className="font-semibold">
                          Step {event.step_number} · {step.title}
                        </span>
                      </>
                    ) : (
                      <>
                        Someone in your cohort completed{' '}
                        <span className="font-semibold">
                          Step {event.step_number}: {step.title}
                        </span>
                      </>
                    )}
                  </p>
                </div>
                {event.kind === 'milestone' && (
                  <Badge variant="gold" className="shrink-0 text-xs">
                    Milestone
                  </Badge>
                )}
              </li>
            )
          })}
        </ul>
      </section>

      <section className="bg-cream-50 border-border rounded-lg border p-6 text-center">
        <h2 className="font-display text-navy-900 text-xl font-bold">
          Need a mentor?
        </h2>
        <p className="text-ink-secondary mx-auto mt-2 max-w-md text-sm leading-relaxed">
          Tell your coordinator what you&apos;re stuck on. They&apos;ll match
          you with a mentor from our pool who&apos;s lived through it.
        </p>
        <div className="mt-5">
          <Button asChild>
            <Link href={'/dashboard/help' as Route}>
              Request help
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
