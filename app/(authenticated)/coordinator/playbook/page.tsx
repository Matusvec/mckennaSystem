import type { Metadata } from 'next'
import Link from 'next/link'
import type { Route } from 'next'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  ArrowRight,
  BookOpen,
  Users,
  Sparkles,
  ListChecks,
  TrendingUp,
} from '@/components/ui/icons'

export const metadata: Metadata = { title: 'Coordinator playbook' }

const SECTIONS = [
  {
    href: '/coordinator/bootcamp',
    icon: BookOpen,
    title: 'The 8-week bootcamp',
    description:
      'Week-by-week curriculum: PowerPoints, handouts, teaching notes, guest entrepreneur examples, recorded lectures.',
    badge: '8 weeks',
  },
  {
    href: '/coordinator/mentoring',
    icon: Users,
    title: 'Mentor methodology',
    description:
      'How to find, train, match, and structure mentor engagements. The 5-part playbook from upbi.org.',
    badge: 'Playbook',
  },
  {
    href: '/coordinator/student-consulting',
    icon: Sparkles,
    title: 'Student consulting',
    description:
      'Selecting clients, the course, client meetings, templates, producing deliverables. Mendoza practice details.',
    badge: 'Playbook',
  },
  {
    href: '/coordinator/calendar',
    icon: ListChecks,
    title: 'Annual calendar & starter kit',
    description:
      "Year-at-a-glance cadence, milestones, the starter kit each cohort needs at launch.",
    badge: 'Reference',
  },
  {
    href: '/coordinator/budget',
    icon: TrendingUp,
    title: 'Sample budget & funding',
    description:
      "What a UPBI cohort actually costs to run, plus partnership funding patterns we've seen work.",
    badge: 'Reference',
  },
  {
    href: '/coordinator/financing',
    icon: TrendingUp,
    title: 'Financing low-income ventures',
    description:
      "Loan products, microfinance partners, grant programs — what's available to your entrepreneurs.",
    badge: 'Reference',
  },
]

export default function CoordinatorPlaybookPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <header className="mb-10">
        <p
          className="text-ink-secondary mb-2 text-xs font-semibold uppercase"
          style={{
            letterSpacing: 'var(--tracking-eyebrow)',
            fontFamily: 'var(--font-sans)',
          }}
        >
          Coordinator playbook
        </p>
        <h1 className="font-display text-navy-900 text-3xl font-bold sm:text-4xl">
          Run a cohort. The full playbook.
        </h1>
        <div
          aria-hidden="true"
          className="bg-amber-500 mt-4 h-[3px] w-12 rounded-full"
        />
        <p className="text-ink-secondary mt-4 max-w-2xl text-base leading-relaxed">
          Everything UPBI coordinators need to run a cohort in their city —
          curriculum, mentor methodology, budget references, calendar
          cadence. All gated behind your coordinator account.
        </p>
        <p className="text-ink-muted mt-3 text-xs">
          Source: migration in progress from upbi.org. Some sections link
          out to the WordPress originals until the content move completes.
        </p>
      </header>

      <div className="grid gap-5 sm:grid-cols-2">
        {SECTIONS.map((s) => (
          <Link
            key={s.href}
            href={s.href as Route}
            className="group bg-cream-50 border-border hover:border-border-strong hover:shadow-warm-md focus-visible:outline-amber-500 block rounded-lg border p-6 transition focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <div className="flex items-start justify-between gap-3">
              <s.icon className="text-amber-700 size-5" aria-hidden="true" />
              <span className="text-ink-muted text-xs font-semibold uppercase tracking-wide">
                {s.badge}
              </span>
            </div>
            <h2 className="font-display text-navy-900 mt-3 text-lg font-bold">
              {s.title}
            </h2>
            <p className="text-ink-secondary mt-2 text-sm leading-relaxed">
              {s.description}
            </p>
            <span className="text-amber-700 mt-4 inline-flex items-center gap-1 text-sm font-semibold group-hover:gap-2">
              Open <ArrowRight className="size-3.5" />
            </span>
          </Link>
        ))}
      </div>

      <Card className="bg-navy-900 border-navy-800 mt-10">
        <CardContent className="p-6">
          <p
            className="mb-2 text-xs font-semibold uppercase"
            style={{
              color: 'var(--color-gold-500)',
              letterSpacing: 'var(--tracking-eyebrow)',
              fontFamily: 'var(--font-sans)',
            }}
          >
            Partner cities
          </p>
          <h2 className="font-display text-cream-50 text-xl font-bold">
            Cross-cohort context.
          </h2>
          <p className="text-cream-200 mt-2 text-sm leading-relaxed">
            See how other cities run their cohorts, share materials, and
            discuss what&apos;s working.
          </p>
          <div className="mt-5">
            <Button asChild>
              <Link href={'/coordinator/cities' as Route}>
                Partner cities directory
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
