/**
 * @file app/(authenticated)/dashboard/page.tsx
 *
 * Dashboard placeholder — protected by the `(authenticated)` route group layout.
 *
 * Shows:
 *   1. "Today's Focus" card — placeholder
 *   2. 80 Steps curriculum summary stats card (live from seed data)
 *   3. "Continue with Step 28" amber CTA card
 *
 * The real dashboard UI ships in Track D (Entrepreneur Operating System).
 */

import type { Metadata } from 'next'
import Link from 'next/link'
import type { Route } from 'next'
import { STAGES, MILESTONES, stepCountByStage } from '@/lib/data/steps'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Sparkles, ListChecks, ChevronRight, Award } from '@/components/ui/icons'

export const metadata: Metadata = {
  title: 'Dashboard',
}

export default function DashboardPage() {
  const counts = stepCountByStage()

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Page heading */}
      <div>
        <h1
          className="font-display text-3xl font-bold text-navy-900 leading-heading tracking-display"
        >
          Dashboard
        </h1>
        {/* Amber accent rule */}
        <div
          aria-hidden="true"
          className="mt-3 h-0.5 w-14 rounded-full bg-amber-500"
        />
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Card 1: Today's Focus (placeholder) */}
      {/* ------------------------------------------------------------------ */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Sparkles className="size-4 text-amber-500" aria-hidden="true" />
            <CardTitle className="text-lg">Today&apos;s Focus</CardTitle>
          </div>
          <CardDescription>
            Your personalised daily priority will appear here once the Financial
            Guide is active. Full dashboard ships in Track D.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded bg-cream-200 px-4 py-3 text-sm text-ink-secondary leading-body">
            <span className="font-semibold text-ink">Coming soon:</span> The Financial
            Guide AI will surface your most important next action each day based on
            your current step and business stage.
          </div>
        </CardContent>
      </Card>

      {/* ------------------------------------------------------------------ */}
      {/* Card 2: 80 Steps curriculum summary */}
      {/* ------------------------------------------------------------------ */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <ListChecks className="size-4 text-navy-900" aria-hidden="true" />
            <CardTitle className="text-lg">80 Steps to Sustainability</CardTitle>
          </div>
          <CardDescription>
            Your path across three stages — Planning, Launch, Stabilization.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
            {(Object.keys(STAGES) as Array<keyof typeof STAGES>).map((stage) => {
              const { label, description } = STAGES[stage]
              const count = counts[stage]
              return (
                <div
                  key={stage}
                  className="rounded bg-cream-200 p-4 text-left"
                >
                  <p className="text-2xs font-semibold uppercase tracking-caps text-muted-foreground mb-1">
                    {label}
                  </p>
                  <p className="font-display text-3xl font-bold text-navy-900 leading-none mb-1.5">
                    {count}
                  </p>
                  <p className="text-xs text-ink-secondary leading-body">
                    {description}
                  </p>
                </div>
              )
            })}
          </div>

          {/* Milestone callout */}
          <div className="flex items-start gap-3 rounded border border-gold-100 bg-gold-50 px-4 py-3">
            <Award className="size-4 text-gold-700 mt-0.5 shrink-0" aria-hidden="true" />
            <p className="text-xs text-ink-secondary leading-body">
              <span className="font-semibold text-ink">
                {MILESTONES.length} milestone steps:
              </span>{' '}
              {MILESTONES.join(', ')}. Completing each unlocks an acknowledgment
              and notifies your coordinator.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* ------------------------------------------------------------------ */}
      {/* Card 3: Continue with Step 28 CTA */}
      {/* ------------------------------------------------------------------ */}
      <Card className="border-amber-200 bg-amber-50">
        <CardHeader>
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <CardTitle className="text-lg">Continue Your Journey</CardTitle>
            <Badge variant="amber">Step 28</Badge>
          </div>
          <CardDescription>
            Pick up where you left off. Each step brings you closer to a
            sustainable, growing business.
          </CardDescription>
        </CardHeader>
        <CardFooter>
          <Button asChild>
            <Link href={'/steps/28' as Route}>
              Continue with Step 28
              <ChevronRight className="size-4" />
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href={'/steps' as Route}>View all steps</Link>
          </Button>
        </CardFooter>
      </Card>

      {/* Dev note */}
      <p className="text-xs text-muted-foreground text-center italic">
        Full dashboard ships in Track D (Entrepreneur Operating System).
        You&apos;re authenticated — the gate works.
      </p>
    </div>
  )
}
