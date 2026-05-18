/**
 * @file app/(authenticated)/dashboard/page.tsx
 *
 * Dashboard placeholder — protected by the `(authenticated)` route group layout.
 *
 * Shows a live curriculum summary drawn from the 80 Steps seed module so that:
 *   1. `/dashboard` is a valid redirect target after magic-link sign-in.
 *   2. The 80 Steps import path and types are verified end-to-end.
 *   3. Developers can see the step counts per stage as a quick sanity check.
 *
 * The real dashboard UI ships in Track D (Entrepreneur Operating System).
 */

import type { Metadata } from 'next'
import { STAGES, MILESTONES, stepCountByStage } from '@/lib/data/steps'

export const metadata: Metadata = {
  title: 'Dashboard',
}

export default function DashboardPage() {
  const counts = stepCountByStage()

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '4rem 1.5rem',
        textAlign: 'center',
      }}
    >
      <h1
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
          fontWeight: 700,
          lineHeight: 'var(--leading-heading)',
          letterSpacing: 'var(--tracking-display)',
          color: 'var(--color-navy-900)',
          marginBottom: '1rem',
        }}
      >
        Dashboard
      </h1>

      {/* Amber accent rule */}
      <div
        aria-hidden="true"
        style={{
          height: '3px',
          width: '2.75rem',
          borderRadius: '9999px',
          backgroundColor: 'var(--color-accent-rule)',
          marginBottom: '1.5rem',
        }}
      />

      <p
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '1rem',
          color: 'var(--color-ink-secondary)',
          lineHeight: 'var(--leading-body)',
          maxWidth: '40ch',
          marginBottom: '2rem',
        }}
      >
        80 steps across 3 stages — your path to a sustainable business.
      </p>

      {/* Stage summary cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '1rem',
          width: '100%',
          maxWidth: '640px',
          marginBottom: '2rem',
        }}
      >
        {(Object.keys(STAGES) as Array<keyof typeof STAGES>).map((stage) => {
          const { label, description } = STAGES[stage]
          const count = counts[stage]
          return (
            <div
              key={stage}
              style={{
                border: '1px solid var(--color-border)',
                borderRadius: '0.75rem',
                padding: '1.25rem',
                textAlign: 'left',
                backgroundColor: 'var(--color-surface)',
              }}
            >
              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: 'var(--color-ink-tertiary)',
                  marginBottom: '0.25rem',
                }}
              >
                {label}
              </p>
              <p
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2rem',
                  fontWeight: 700,
                  color: 'var(--color-navy-900)',
                  lineHeight: 1,
                  marginBottom: '0.5rem',
                }}
              >
                {count}
              </p>
              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.8125rem',
                  color: 'var(--color-ink-secondary)',
                  lineHeight: 'var(--leading-body)',
                }}
              >
                {description}
              </p>
            </div>
          )
        })}
      </div>

      <p
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '0.875rem',
          color: 'var(--color-ink-tertiary)',
          maxWidth: '44ch',
        }}
      >
        {MILESTONES.length} milestone steps: {MILESTONES.join(', ')}. Completing
        each unlocks an acknowledgment and notifies your coordinator.
      </p>

      <p
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '0.8125rem',
          color: 'var(--color-ink-tertiary)',
          marginTop: '2.5rem',
          fontStyle: 'italic',
        }}
      >
        Full dashboard ships in Track D (Entrepreneur Operating System).
        You&apos;re authenticated — the gate works.
      </p>
    </div>
  )
}
