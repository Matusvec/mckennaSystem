import type { Metadata } from 'next'
import Link from 'next/link'
import type { Route } from 'next'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, BookOpen } from '@/components/ui/icons'

export const metadata: Metadata = { title: 'Bootcamp · Coordinator' }

interface Week {
  number: number
  title: string
  summary: string
  hasPowerpoints: boolean
  hasHandouts: boolean
  hasVideos: boolean
  hasTeachingNotes: boolean
}

const WEEKS: Week[] = [
  {
    number: 1,
    title: 'Introduction',
    summary:
      'Setting expectations, the entrepreneur as an identity, the Stepwise Method overview.',
    hasPowerpoints: true,
    hasHandouts: true,
    hasVideos: true,
    hasTeachingNotes: true,
  },
  {
    number: 2,
    title: 'The Numbers',
    summary:
      'Bookkeeping basics, breakeven, the profit model — the financial foundations every business needs.',
    hasPowerpoints: true,
    hasHandouts: true,
    hasVideos: true,
    hasTeachingNotes: true,
  },
  {
    number: 3,
    title: 'Planning and Strategic Thinking',
    summary:
      'Business model, opportunity horizon, vision under uncertainty.',
    hasPowerpoints: true,
    hasHandouts: true,
    hasVideos: true,
    hasTeachingNotes: true,
  },
  {
    number: 4,
    title: 'Markets, Customers, and Pricing',
    summary:
      'Market analysis, the 4 Ps, pricing without flinching, sales channels.',
    hasPowerpoints: true,
    hasHandouts: true,
    hasVideos: true,
    hasTeachingNotes: true,
  },
  {
    number: 5,
    title: 'Operations',
    summary:
      'Mapping your operations model, managing specific areas, creating experiences customers come back for.',
    hasPowerpoints: true,
    hasHandouts: true,
    hasVideos: true,
    hasTeachingNotes: true,
  },
  {
    number: 6,
    title: 'Legal, Insurance, and Location',
    summary:
      'Business registration, EIN, key legal issues, insurance basics, location selection.',
    hasPowerpoints: true,
    hasHandouts: true,
    hasVideos: true,
    hasTeachingNotes: true,
  },
  {
    number: 7,
    title: 'People and Leadership',
    summary:
      'Hiring your first employee, labor law, leading yourself as your business grows.',
    hasPowerpoints: true,
    hasHandouts: true,
    hasVideos: true,
    hasTeachingNotes: true,
  },
  {
    number: 8,
    title: 'Technology, Marketing Tech, and Going Forward',
    summary:
      'AI in your business, payment platforms, social media, cybersecurity, post-bootcamp roadmap.',
    hasPowerpoints: true,
    hasHandouts: true,
    hasVideos: true,
    hasTeachingNotes: true,
  },
]

export default function BootcampPage() {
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
          Coordinator · Bootcamp
        </p>
        <h1 className="font-display text-navy-900 text-3xl font-bold sm:text-4xl">
          The 8-week bootcamp curriculum.
        </h1>
        <div
          aria-hidden="true"
          className="bg-amber-500 mt-4 h-[3px] w-12 rounded-full"
        />
        <p className="text-ink-secondary mt-4 max-w-2xl text-base leading-relaxed">
          Every UPBI cohort starts with the 8-week bootcamp. Each week has
          its own PowerPoint deck, handouts, teaching notes for the
          coordinator, guest entrepreneur examples, and recorded lectures.
        </p>
        <p className="text-ink-muted mt-3 text-xs">
          Materials migration from upbi.org/bootcamp-and-special-sessions/
          in progress.
        </p>
      </header>

      <ol className="space-y-4">
        {WEEKS.map((w) => (
          <li key={w.number}>
            <Link
              href={`/coordinator/bootcamp/week-${w.number}` as Route}
              className="group bg-cream-50 border-border hover:border-border-strong focus-visible:outline-amber-500 flex items-start gap-4 rounded-lg border p-5 transition focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <div className="bg-amber-100 text-amber-700 font-display flex size-12 shrink-0 items-center justify-center rounded-full text-lg font-bold">
                {w.number}
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="font-display text-navy-900 text-lg font-bold">
                  Week {w.number}: {w.title}
                </h2>
                <p className="text-ink-secondary mt-2 text-sm leading-relaxed">
                  {w.summary}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {w.hasPowerpoints && (
                    <Badge variant="muted" className="text-[10px]">
                      PowerPoints
                    </Badge>
                  )}
                  {w.hasHandouts && (
                    <Badge variant="muted" className="text-[10px]">
                      Handouts
                    </Badge>
                  )}
                  {w.hasVideos && (
                    <Badge variant="muted" className="text-[10px]">
                      Videos
                    </Badge>
                  )}
                  {w.hasTeachingNotes && (
                    <Badge variant="muted" className="text-[10px]">
                      Teaching notes
                    </Badge>
                  )}
                </div>
              </div>
              <ArrowRight
                aria-hidden="true"
                className="text-ink-muted mt-2 size-4 shrink-0 transition group-hover:translate-x-0.5 group-hover:text-amber-700"
              />
            </Link>
          </li>
        ))}
      </ol>

      <Card className="bg-cream-50 border-border mt-10">
        <CardContent className="flex items-start gap-3 p-5">
          <BookOpen
            aria-hidden="true"
            className="text-amber-700 mt-0.5 size-5 shrink-0"
          />
          <div className="min-w-0">
            <p className="text-ink text-sm font-semibold">
              Special sessions, binder materials, case studies.
            </p>
            <p className="text-ink-secondary mt-1 text-sm leading-relaxed">
              In addition to the 8 weeks, UPBI runs optional special
              sessions and provides binder materials and case studies.
              Migration of these from upbi.org pending.
            </p>
            <div className="mt-3">
              <Button asChild variant="ghost" size="sm">
                <a
                  href="https://upbi.org/bootcamp-and-special-sessions/special-sessions/"
                  rel="noopener noreferrer"
                >
                  Special sessions on upbi.org
                  <ArrowRight />
                </a>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
