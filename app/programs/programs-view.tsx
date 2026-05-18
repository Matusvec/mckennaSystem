'use client'

import * as React from 'react'
import Link from 'next/link'
import type { Route } from 'next'
import { STEPS, STAGES, MILESTONES, type Stage } from '@/lib/data/steps'
import { Badge } from '@/components/ui/badge'
import { Award } from '@/components/ui/icons'
import { cn } from '@/lib/utils'

type Filter = 'all' | 'milestones' | Stage

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All steps' },
  { value: 'milestones', label: `Milestones (${MILESTONES.length})` },
  { value: 'planning', label: STAGES.planning.label },
  { value: 'launch', label: STAGES.launch.label },
  { value: 'stabilization', label: STAGES.stabilization.label },
]

export function ProgramsView() {
  const [filter, setFilter] = React.useState<Filter>('all')

  const filtered = React.useMemo(() => {
    if (filter === 'all') return STEPS
    if (filter === 'milestones') return STEPS.filter((s) => s.isMilestone)
    return STEPS.filter((s) => s.stage === filter)
  }, [filter])

  const grouped = React.useMemo(() => {
    const byStage: Record<Stage, typeof STEPS> = {
      planning: [],
      launch: [],
      stabilization: [],
    }
    for (const s of filtered) byStage[s.stage].push(s)
    return byStage
  }, [filtered])

  return (
    <div className="px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <div className="bg-cream-50 border-border sticky top-16 z-20 -mx-2 mb-8 flex flex-wrap gap-2 rounded-lg border p-2 shadow-sm">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              onClick={() => setFilter(f.value)}
              className={cn(
                'rounded-md px-3 py-1.5 text-sm font-semibold transition',
                'focus-visible:outline-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2',
                filter === f.value
                  ? 'bg-navy-900 text-cream-50'
                  : 'text-ink-secondary hover:bg-cream-200 hover:text-ink',
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        {(['planning', 'launch', 'stabilization'] as Stage[]).map((stage) => {
          const items = grouped[stage]
          if (items.length === 0) return null
          const s = STAGES[stage]
          return (
            <section
              key={stage}
              id={stage}
              className="border-border scroll-mt-32 border-b py-12 last:border-b-0"
            >
              <div className="flex items-baseline justify-between">
                <h2 className="font-display text-navy-900 text-3xl font-bold sm:text-4xl">
                  {s.label}
                </h2>
                <p className="text-ink-muted text-sm">
                  Steps {s.range[0]}–{s.range[1]}
                </p>
              </div>
              <p className="text-ink-secondary mt-3 max-w-2xl text-base leading-relaxed">
                {s.description}
              </p>
              <ul className="mt-8 grid gap-2">
                {items.map((step) => (
                  <li key={step.number}>
                    <Link
                      href={`/steps/${step.number}` as Route}
                      className="bg-cream-50 border-border hover:border-border-strong hover:bg-cream-100 focus-visible:outline-amber-500 group flex items-start gap-4 rounded-md border p-4 transition focus-visible:outline-2 focus-visible:outline-offset-2"
                    >
                      <span
                        className="font-display text-navy-900 mt-0.5 inline-block w-10 shrink-0 text-right text-xl font-bold tabular-nums"
                        aria-hidden="true"
                      >
                        {step.number.toString().padStart(2, '0')}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="text-ink font-sans block text-base font-medium leading-snug">
                          {step.title}
                        </span>
                        {step.category && (
                          <span className="text-ink-muted mt-1 block text-xs">
                            {step.category}
                          </span>
                        )}
                      </span>
                      {step.isMilestone && (
                        <Badge variant="gold" className="shrink-0">
                          <Award className="size-3" />
                          Milestone
                        </Badge>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}

        {filtered.length === 0 && (
          <p className="text-ink-muted py-12 text-center text-sm">
            No steps match this filter.
          </p>
        )}
      </div>
    </div>
  )
}
