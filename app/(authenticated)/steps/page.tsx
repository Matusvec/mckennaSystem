import type { Metadata } from 'next'
import { StepsView } from './steps-view'

export const metadata: Metadata = {
  title: 'Your steps',
}

// Stub completion state — replaced with Supabase query in Phase 4 proper.
const COMPLETED_STEPS = new Set<number>([
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21,
  22,
])
const CURRENT_STEP = 28

export default function StepsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <header className="mb-8">
        <p
          className="text-ink-secondary mb-2 text-xs font-semibold uppercase"
          style={{
            letterSpacing: 'var(--tracking-eyebrow)',
            fontFamily: 'var(--font-sans)',
          }}
        >
          Curriculum
        </p>
        <h1 className="font-display text-navy-900 text-3xl font-bold sm:text-4xl">
          Your 80 steps.
        </h1>
        <div
          aria-hidden="true"
          className="bg-amber-500 mt-4 h-[3px] w-12 rounded-full"
        />
      </header>
      <StepsView
        completedSteps={Array.from(COMPLETED_STEPS)}
        currentStep={CURRENT_STEP}
      />
    </div>
  )
}
