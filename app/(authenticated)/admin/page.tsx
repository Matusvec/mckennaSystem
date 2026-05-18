import type { Metadata } from 'next'
import Link from 'next/link'
import type { Route } from 'next'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, ListChecks, Sparkles, BookOpen, Users } from '@/components/ui/icons'
import { STEPS } from '@/lib/data/steps'

export const metadata: Metadata = { title: 'Admin' }

// Stub metrics — replaced with Supabase aggregates in Phase 4/5.
const METRICS = {
  active_participants: 187,
  active_cohorts: 4,
  guide_sessions_today: 42,
  documents_indexed: 0, // pending Phase 3 RAG ingestion
}

const SECTIONS = [
  {
    href: '/admin/eval/rag',
    icon: BookOpen,
    title: 'RAG verification',
    description:
      "Query the chatbot's retrieval index. Approve corpus quality before the Guide goes live to a cohort.",
    status: 'Pending Phase 3',
  },
  {
    href: '/admin/eval',
    icon: Sparkles,
    title: 'AI eval dashboard',
    description:
      'Extraction accuracy, guardrail compliance, grounding score, token spend per user.',
    status: 'Pending Phase 5',
  },
  {
    href: '/admin/content',
    icon: ListChecks,
    title: 'Step content editor',
    description:
      "Inline-edit step lecture text, attach worksheets, update video links. Changes versioned for the professor's review.",
    status: 'Pending Phase 4',
  },
  {
    href: '/admin/cohorts',
    icon: Users,
    title: 'Cohorts',
    description:
      'Create cohorts, enroll participants, assign coordinators. Bulk operations on participant records.',
    status: 'Pending Phase 4',
  },
] as const

export default function AdminPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <header className="mb-8">
        <p
          className="text-ink-secondary mb-1 text-xs font-semibold uppercase"
          style={{
            letterSpacing: 'var(--tracking-eyebrow)',
            fontFamily: 'var(--font-sans)',
          }}
        >
          Admin
        </p>
        <h1 className="font-display text-navy-900 text-3xl font-bold sm:text-4xl">
          Program oversight.
        </h1>
        <div
          aria-hidden="true"
          className="bg-amber-500 mt-4 h-[3px] w-12 rounded-full"
        />
      </header>

      <section className="mb-10 grid gap-4 sm:grid-cols-4">
        <Stat label="Active participants" value={METRICS.active_participants} />
        <Stat label="Active cohorts" value={METRICS.active_cohorts} />
        <Stat label="Guide sessions today" value={METRICS.guide_sessions_today} />
        <Stat
          label="Curriculum chunks indexed"
          value={`${METRICS.documents_indexed} / ${STEPS.length}`}
          note="Phase 3"
        />
      </section>

      <section>
        <h2 className="font-display text-navy-900 mb-5 text-xl font-bold">
          Tools.
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {SECTIONS.map((s) => (
            <Link
              key={s.href}
              href={s.href as Route}
              className="bg-cream-50 border-border hover:border-border-strong hover:shadow-warm-md focus-visible:outline-amber-500 group block rounded-lg border p-6 transition focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <div className="flex items-start justify-between gap-3">
                <s.icon className="text-navy-900 size-5" aria-hidden="true" />
                <Badge variant="outline" className="shrink-0 text-xs">
                  {s.status}
                </Badge>
              </div>
              <h3 className="font-display text-navy-900 mt-3 text-lg font-bold">
                {s.title}
              </h3>
              <p className="text-ink-secondary mt-2 text-sm leading-relaxed">
                {s.description}
              </p>
              <span className="text-amber-700 mt-4 inline-flex items-center gap-1 text-sm font-semibold group-hover:gap-2">
                Open <ArrowRight className="size-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}

function Stat({
  label,
  value,
  note,
}: {
  label: string
  value: number | string
  note?: string
}) {
  return (
    <Card>
      <CardContent className="p-5">
        <p className="text-ink-secondary text-xs font-semibold uppercase tracking-wide">
          {label}
        </p>
        <p
          className="font-display text-navy-900 mt-2 text-3xl font-bold"
          style={{ letterSpacing: '-0.03em' }}
        >
          {value}
        </p>
        {note && <p className="text-ink-muted mt-1 text-xs">{note}</p>}
      </CardContent>
    </Card>
  )
}
