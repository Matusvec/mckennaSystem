import type { Metadata } from 'next'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export const metadata: Metadata = { title: 'Cohorts · Admin' }

const COHORTS = [
  {
    id: 'c-23',
    name: 'Cohort 23 · Spring 2026',
    members: 18,
    status: 'active',
    started: '2026-02-15',
    coordinator: 'Mason V.',
  },
  {
    id: 'c-22',
    name: 'Cohort 22 · Winter 2026',
    members: 21,
    status: 'active',
    started: '2025-12-05',
    coordinator: 'Mason V.',
  },
  {
    id: 'c-21',
    name: 'Cohort 21 · Fall 2025',
    members: 19,
    status: 'graduated',
    started: '2025-09-01',
    coordinator: 'Mason V.',
  },
  {
    id: 'c-int-3',
    name: 'International · Lagos / Quito',
    members: 24,
    status: 'active',
    started: '2026-01-20',
    coordinator: 'Mason V.',
  },
] as const

export default function CohortsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p
            className="text-ink-secondary mb-1 text-xs font-semibold uppercase"
            style={{
              letterSpacing: 'var(--tracking-eyebrow)',
              fontFamily: 'var(--font-sans)',
            }}
          >
            Admin · Cohorts
          </p>
          <h1 className="font-display text-navy-900 text-3xl font-bold sm:text-4xl">
            Cohorts.
          </h1>
        </div>
        <Button disabled>+ New cohort</Button>
      </header>

      <ul className="space-y-3">
        {COHORTS.map((c) => (
          <li key={c.id}>
            <Card>
              <CardContent className="p-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-display text-navy-900 text-lg font-bold">
                        {c.name}
                      </p>
                      <Badge
                        variant={
                          c.status === 'active' ? 'amber' : 'muted'
                        }
                        className="text-xs"
                      >
                        {c.status}
                      </Badge>
                    </div>
                    <p className="text-ink-secondary mt-1 text-xs">
                      Started {c.started} · Coordinator: {c.coordinator}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-ink-secondary text-xs font-semibold uppercase tracking-wide">
                        Members
                      </p>
                      <p className="font-display text-navy-900 text-2xl font-bold tabular-nums">
                        {c.members}
                      </p>
                    </div>
                    <Button variant="outline" size="sm" disabled>
                      Open
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </li>
        ))}
      </ul>

      <p className="text-ink-muted mt-8 text-center text-sm">
        CRUD lands in Phase 7. This page is a list-only stub.
      </p>
    </div>
  )
}
