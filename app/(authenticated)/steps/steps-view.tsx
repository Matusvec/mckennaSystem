'use client'

import * as React from 'react'
import Link from 'next/link'
import type { Route } from 'next'
import { STEPS, STAGES, MILESTONES, type Stage } from '@/lib/data/steps'
import { Badge } from '@/components/ui/badge'
import { Award } from '@/components/ui/icons'
import { cn } from '@/lib/utils'

type Filter = 'all' | 'todo' | 'completed' | 'milestones' | Stage

interface StepsViewProps {
  completedSteps: number[]
  currentStep: number
}

export function StepsView({ completedSteps, currentStep }: StepsViewProps) {
  const completed = React.useMemo(() => new Set(completedSteps), [completedSteps])
  const [filter, setFilter] = React.useState<Filter>('all')

  const FILTERS: { value: Filter; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'todo', label: `To do (${STEPS.length - completed.size})` },
    { value: 'completed', label: `Done (${completed.size})` },
    { value: 'milestones', label: `Milestones (${MILESTONES.length})` },
    { value: 'planning', label: STAGES.planning.label },
    { value: 'launch', label: STAGES.launch.label },
    { value: 'stabilization', label: STAGES.stabilization.label },
  ]

  const filtered = React.useMemo(() => {
    switch (filter) {
      case 'all':
        return STEPS
      case 'todo':
        return STEPS.filter((s) => !completed.has(s.number))
      case 'completed':
        return STEPS.filter((s) => completed.has(s.number))
      case 'milestones':
        return STEPS.filter((s) => s.isMilestone)
      default:
        return STEPS.filter((s) => s.stage === filter)
    }
  }, [filter, completed])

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
    <>
      <div className="bg-cream-50 border-border mb-6 flex flex-wrap gap-2 rounded-lg border p-2 shadow-sm">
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
          <section key={stage} className="border-border border-b py-6 last:border-b-0">
            <div className="flex items-baseline justify-between">
              <h2 className="font-display text-navy-900 text-2xl font-bold">
                {s.label}
              </h2>
              <p className="text-ink-muted text-xs">
                Steps {s.range[0]}–{s.range[1]}
              </p>
            </div>
            <ul className="mt-5 grid gap-2">
              {items.map((step) => {
                const isDone = completed.has(step.number)
                const isCurrent = step.number === currentStep
                return (
                  <li key={step.number}>
                    <Link
                      href={`/steps/${step.number}` as Route}
                      className={cn(
                        'group bg-cream-50 border-border hover:border-border-strong focus-visible:outline-amber-500 flex items-start gap-4 rounded-md border p-4 transition focus-visible:outline-2 focus-visible:outline-offset-2',
                        isCurrent && 'border-amber-300 bg-amber-50',
                        isDone && 'opacity-75',
                      )}
                    >
                      <span
                        className={cn(
                          'font-display mt-0.5 inline-block w-10 shrink-0 text-right text-xl font-bold tabular-nums',
                          isDone ? 'text-ink-muted line-through' : 'text-navy-900',
                        )}
                        aria-hidden="true"
                      >
                        {step.number.toString().padStart(2, '0')}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span
                          className={cn(
                            'font-sans block text-base font-medium leading-snug',
                            isDone ? 'text-ink-secondary line-through' : 'text-ink',
                          )}
                        >
                          {step.title}
                        </span>
                        {step.category && (
                          <span className="text-ink-muted mt-1 block text-xs">
                            {step.category}
                          </span>
                        )}
                      </span>
                      <div className="flex flex-wrap items-start gap-2">
                        {isCurrent && (
                          <Badge variant="amber" className="shrink-0">
                            Current
                          </Badge>
                        )}
                        {step.isMilestone && (
                          <Badge variant="gold" className="shrink-0">
                            <Award className="size-3" />
                            Milestone
                          </Badge>
                        )}
                        {isDone && (
                          <Badge variant="success" className="shrink-0">
                            Done
                          </Badge>
                        )}
                      </div>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </section>
        )
      })}

      {filtered.length === 0 && (
        <p className="text-ink-muted py-12 text-center text-sm">
          No steps match this filter.
        </p>
      )}
    </>
  )
}
