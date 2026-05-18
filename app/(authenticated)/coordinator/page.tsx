import type { Metadata } from 'next'
import { CoordinatorEntry } from './coordinator-entry'

export const metadata: Metadata = { title: 'Coordinator · SBDC entry' }

// Stub participants — replaced with Supabase query in Phase 2 proper.
const PARTICIPANTS = [
  {
    id: 'p1',
    name: 'Maria Santos',
    business: 'Santos Bakery',
    city: 'South Bend, IN',
    stage: 'launch' as const,
    current_step: 28,
    last_contact: '2026-05-10',
  },
  {
    id: 'p2',
    name: 'Daniel Okafor',
    business: 'Lagos Logistics',
    city: 'Lagos, NG',
    stage: 'stabilization' as const,
    current_step: 61,
    last_contact: '2026-05-12',
  },
  {
    id: 'p3',
    name: 'Camila Reyes',
    business: 'Tienda Reyes',
    city: 'Quito, EC',
    stage: 'planning' as const,
    current_step: 14,
    last_contact: '2026-04-29',
  },
  {
    id: 'p4',
    name: 'Sarah Chen',
    business: 'Chen Consulting',
    city: 'Indianapolis, IN',
    stage: 'launch' as const,
    current_step: 34,
    last_contact: '2026-05-15',
  },
  {
    id: 'p5',
    name: 'James Williams',
    business: 'Williams Plumbing',
    city: 'Detroit, MI',
    stage: 'stabilization' as const,
    current_step: 72,
    last_contact: '2026-05-08',
  },
]

export default function CoordinatorPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <header className="mb-6">
        <p
          className="text-ink-secondary mb-1 text-xs font-semibold uppercase"
          style={{
            letterSpacing: 'var(--tracking-eyebrow)',
            fontFamily: 'var(--font-sans)',
          }}
        >
          Coordinator · SBDC entry
        </p>
        <h1 className="font-display text-navy-900 text-3xl font-bold">
          Log a session.
        </h1>
        <p className="text-ink-secondary mt-1 text-sm">
          One screen. Autosaves every 5 seconds.
        </p>
      </header>
      <CoordinatorEntry participants={PARTICIPANTS} />
    </div>
  )
}
