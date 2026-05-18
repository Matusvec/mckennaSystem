import type { Metadata } from 'next'
import Link from 'next/link'
import type { Route } from 'next'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, Users, Sparkles } from '@/components/ui/icons'

export const metadata: Metadata = { title: 'Mentor methodology · Coordinator' }

const SECTIONS = [
  {
    title: 'Quick mentor reference guide',
    summary:
      "The one-pager every mentor gets at orientation. Expectations, time commitment, escalation paths, what's in scope and what isn't.",
    upbiSlug: 'quick-mentor-reference-guide',
  },
  {
    title: 'Finding and training mentors',
    summary:
      'Where to source mentors in your city, the screening process, and the 4-hour onboarding that turns "willing volunteer" into "actually useful."',
    upbiSlug: 'finding-and-training-mentors',
  },
  {
    title: 'Matching mentors and program participants',
    summary:
      'The matching rubric: industry overlap, stage match, communication style. Coordinator owns the pairing — entrepreneurs don\'t pick.',
    upbiSlug: 'matching-mentors-and-program-participants',
  },
  {
    title: 'Structuring the mentor engagement',
    summary:
      'The structured 4-hour engagement model: kickoff call, three working sessions, debrief. Templates and agendas.',
    upbiSlug: 'structuring-the-mentoring-engagement',
  },
  {
    title: 'Monitoring and success stories',
    summary:
      'Check-in cadence, how to know a pairing is in trouble, when to break and rematch, capturing alumni stories for the next cohort.',
    upbiSlug: 'monitoring-and-success-stories',
  },
]

export default function MentoringPlaybookPage() {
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
          Coordinator · Mentor methodology
        </p>
        <h1 className="font-display text-navy-900 text-3xl font-bold sm:text-4xl">
          The mentor playbook.
        </h1>
        <div
          aria-hidden="true"
          className="bg-amber-500 mt-4 h-[3px] w-12 rounded-full"
        />
        <p className="text-ink-secondary mt-4 max-w-2xl text-base leading-relaxed">
          Five sub-sections covering everything from finding your first
          mentors to monitoring active pairings. Lifted from
          upbi.org/mentoring/.
        </p>
      </header>

      <ol className="space-y-4">
        {SECTIONS.map((s, i) => (
          <li key={s.upbiSlug}>
            <Card className="bg-cream-50 border-border">
              <CardContent className="space-y-3 p-5">
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="font-display text-navy-900 text-lg font-bold">
                    <span className="text-ink-muted mr-2 tabular-nums">
                      {String(i + 1).padStart(2, '0')}.
                    </span>
                    {s.title}
                  </h2>
                  <Badge variant="muted" className="shrink-0 text-[10px]">
                    Playbook
                  </Badge>
                </div>
                <p className="text-ink-secondary text-sm leading-relaxed">
                  {s.summary}
                </p>
                <div className="pt-1">
                  <Button asChild variant="ghost" size="sm">
                    <a
                      href={`https://upbi.org/mentoring/${s.upbiSlug}/`}
                      rel="noopener noreferrer"
                    >
                      Open on upbi.org <ArrowRight />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </li>
        ))}
      </ol>

      <Card className="bg-amber-50 border-amber-200 mt-10">
        <CardContent className="flex items-start gap-3 p-5">
          <Sparkles
            aria-hidden="true"
            className="text-amber-700 mt-0.5 size-5 shrink-0"
          />
          <div className="min-w-0">
            <p className="text-ink text-sm font-semibold">
              Native migration coming.
            </p>
            <p className="text-ink-secondary mt-1 text-sm leading-relaxed">
              Each of these 5 sections becomes a dedicated coordinator page
              once content migrates from upbi.org. The mentor request
              inbox (Phase 7) wires up matching against this playbook.
            </p>
            <div className="mt-3">
              <Button asChild variant="ghost" size="sm">
                <Link href={'/admin/mentors' as Route}>
                  <Users />
                  Manage active mentor pool
                </Link>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
