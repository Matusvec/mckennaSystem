import type { Metadata } from 'next'
import Link from 'next/link'
import type { Route } from 'next'
import { STEPS, STAGES, MILESTONES, type Stage } from '@/lib/data/steps'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Award, ChevronRight } from '@/components/ui/icons'

export const metadata: Metadata = { title: 'Your progress' }

// Stub completion state — replaced with Supabase query in Phase 4.
const COMPLETED = new Set<number>([
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21,
  22,
])
const CURRENT_STEP = 28

export default function ProgressPage() {
  const completed = COMPLETED.size
  const pct = Math.round((completed / STEPS.length) * 100)
  const milestonesHit = MILESTONES.filter((n) => COMPLETED.has(n)).length

  const byStage = (Object.keys(STAGES) as Stage[]).map((s) => {
    const all = STEPS.filter((step) => step.stage === s)
    const done = all.filter((step) => COMPLETED.has(step.number)).length
    return { stage: s, total: all.length, done }
  })

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <header className="mb-10">
        <p
          className="text-ink-secondary mb-2 text-xs font-semibold uppercase"
          style={{
            letterSpacing: 'var(--tracking-eyebrow)',
            fontFamily: 'var(--font-sans)',
          }}
        >
          The long view
        </p>
        <h1 className="font-display text-navy-900 text-3xl font-bold sm:text-4xl">
          Your journey so far.
        </h1>
        <div
          aria-hidden="true"
          className="bg-amber-500 mt-4 h-[3px] w-12 rounded-full"
        />
      </header>

      <div className="mb-10 grid gap-6 sm:grid-cols-3">
        <Card>
          <CardContent className="p-6">
            <p className="text-ink-secondary text-xs font-semibold uppercase tracking-wide">
              Steps complete
            </p>
            <p
              className="font-display text-navy-900 mt-2 text-4xl font-bold"
              style={{ letterSpacing: '-0.03em' }}
            >
              {completed}
              <span className="text-ink-muted text-lg">/{STEPS.length}</span>
            </p>
            <p className="text-ink-muted mt-1 text-xs">{pct}% of the curriculum</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-ink-secondary text-xs font-semibold uppercase tracking-wide">
              Milestones reached
            </p>
            <p
              className="font-display text-navy-900 mt-2 text-4xl font-bold"
              style={{ letterSpacing: '-0.03em' }}
            >
              {milestonesHit}
              <span className="text-ink-muted text-lg">/{MILESTONES.length}</span>
            </p>
            <p className="text-ink-muted mt-1 text-xs">
              Stages you&apos;ve graduated from
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-ink-secondary text-xs font-semibold uppercase tracking-wide">
              Currently on
            </p>
            <p
              className="font-display text-navy-900 mt-2 text-4xl font-bold"
              style={{ letterSpacing: '-0.03em' }}
            >
              Step {CURRENT_STEP}
            </p>
            <p className="text-ink-muted mt-1 text-xs">
              {STAGES[STEPS[CURRENT_STEP - 1].stage].label} stage
            </p>
          </CardContent>
        </Card>
      </div>

      <section className="mb-12">
        <h2 className="font-display text-navy-900 text-xl font-bold">
          By stage.
        </h2>
        <div className="mt-5 space-y-5">
          {byStage.map((row) => {
            const pctStage = Math.round((row.done / row.total) * 100)
            return (
              <div
                key={row.stage}
                className="bg-cream-50 border-border rounded-lg border p-5"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <p className="font-display text-navy-900 text-lg font-bold">
                    {STAGES[row.stage].label}
                  </p>
                  <p className="text-ink-secondary text-sm tabular-nums">
                    {row.done} / {row.total}
                  </p>
                </div>
                <div className="bg-cream-300 mt-3 h-1.5 overflow-hidden rounded-full">
                  <div
                    className="bg-amber-500 h-full"
                    style={{ width: `${pctStage}%` }}
                    aria-hidden="true"
                  />
                </div>
                <p className="text-ink-muted mt-2 text-xs">
                  {pctStage}% complete
                </p>
              </div>
            )
          })}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="font-display text-navy-900 text-xl font-bold">
          Milestones.
        </h2>
        <p className="text-ink-secondary mt-2 text-sm leading-relaxed">
          {MILESTONES.length} of the 80 steps are celebrated as stage
          graduations. Each one unlocks a downloadable acknowledgment.
        </p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {MILESTONES.map((n) => {
            const step = STEPS[n - 1]
            const done = COMPLETED.has(n)
            return (
              <li key={n}>
                <Link
                  href={`/steps/${n}` as Route}
                  className="bg-cream-50 border-border hover:border-gold-300 focus-visible:outline-amber-500 flex items-center gap-3 rounded-lg border p-4 transition focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <Award
                    aria-hidden="true"
                    className={done ? 'text-gold-700 size-5' : 'text-ink-muted size-5'}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-navy-900 truncate text-base font-bold">
                      Step {n}
                    </p>
                    <p className="text-ink-secondary truncate text-xs">
                      {step.title}
                    </p>
                  </div>
                  {done ? (
                    <Badge variant="success">Reached</Badge>
                  ) : (
                    <Badge variant="outline">Pending</Badge>
                  )}
                </Link>
              </li>
            )
          })}
        </ul>
      </section>

      <div className="text-center">
        <Button asChild size="lg">
          <Link href={`/steps/${CURRENT_STEP}` as Route}>
            Back to Step {CURRENT_STEP}
            <ChevronRight />
          </Link>
        </Button>
      </div>
    </div>
  )
}
