import Link from 'next/link'
import type { Route } from 'next'
import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, Globe } from '@/components/ui/icons'

export const metadata = {
  title: 'Workshops — UPBI Ignite',
  description: 'Live workshops and cohort meet-ups led by Ignite mentors and the McKenna Center.',
}

// Stub workshop list — Phase 8 wires this to a Supabase `workshops` table.
const WORKSHOPS = [
  {
    id: 'w1',
    title: 'Pricing your first product without flinching',
    instructor: '[Mentor name]',
    date: '2026-05-28',
    time: '6:30 PM ET',
    format: 'Virtual · Zoom',
    seats: 24,
    seats_filled: 11,
    stage: 'Launch',
  },
  {
    id: 'w2',
    title: 'Hiring your first employee: the legal basics',
    instructor: '[Mentor name]',
    date: '2026-06-04',
    time: '7:00 PM ET',
    format: 'Virtual · Zoom',
    seats: 30,
    seats_filled: 8,
    stage: 'Stabilization',
  },
  {
    id: 'w3',
    title: 'Why your books matter (and how to keep them simple)',
    instructor: '[Mentor name]',
    date: '2026-06-11',
    time: '12:00 PM ET',
    format: 'In-person · Mendoza · South Bend',
    seats: 14,
    seats_filled: 14,
    stage: 'Launch',
  },
  {
    id: 'w4',
    title: 'When your idea collides with reality (open Q&A)',
    instructor: '[PROFESSOR NAME]',
    date: '2026-06-18',
    time: '5:30 PM ET',
    format: 'Virtual · Zoom',
    seats: 60,
    seats_filled: 23,
    stage: 'All stages',
  },
] as const

export default function WorkshopsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="bg-cream-100">
        <header className="border-border border-b px-6 pt-24 pb-14 sm:pt-32">
          <div className="mx-auto max-w-3xl">
            <p
              className="mb-4 text-xs font-semibold uppercase"
              style={{
                color: 'var(--color-gold-700)',
                letterSpacing: 'var(--tracking-eyebrow)',
                fontFamily: 'var(--font-sans)',
              }}
            >
              Live with mentors
            </p>
            <h1
              className="font-display text-navy-900 text-balance font-bold"
              style={{
                fontSize: 'clamp(2.25rem, 5vw, 3.75rem)',
                lineHeight: '1.05',
                letterSpacing: '-0.02em',
              }}
            >
              Workshops &amp; cohort meet-ups.
            </h1>
            <div
              aria-hidden="true"
              className="bg-amber-500 mt-6 h-[3px] w-12 rounded-full"
            />
            <p className="text-ink-secondary mt-6 text-lg leading-relaxed">
              Practical sessions with mentors and Notre Dame faculty —
              targeted at the stage you&apos;re in.
            </p>
          </div>
        </header>

        <section className="px-6 py-16">
          <div className="mx-auto max-w-4xl">
            <ul className="space-y-4">
              {WORKSHOPS.map((w) => {
                const full = w.seats_filled >= w.seats
                const pct = Math.round((w.seats_filled / w.seats) * 100)
                return (
                  <li key={w.id}>
                    <Card>
                      <CardContent className="p-6">
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <Badge variant="muted" className="text-xs">
                                {w.stage}
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                {w.format}
                              </Badge>
                            </div>
                            <h2 className="font-display text-navy-900 mt-3 text-xl font-bold leading-snug">
                              {w.title}
                            </h2>
                            <p className="text-ink-secondary mt-1 text-sm">
                              {w.instructor} ·{' '}
                              {new Date(w.date).toLocaleDateString('en-US', {
                                weekday: 'short',
                                month: 'long',
                                day: 'numeric',
                              })}{' '}
                              · {w.time}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-ink-secondary text-xs">
                              {w.seats_filled}/{w.seats} seats
                            </p>
                            <div className="bg-cream-300 mt-1 h-1 w-24 overflow-hidden rounded-full">
                              <div
                                className={
                                  full
                                    ? 'bg-ink-muted h-full'
                                    : 'bg-amber-500 h-full'
                                }
                                style={{ width: `${pct}%` }}
                                aria-hidden="true"
                              />
                            </div>
                            <div className="mt-3">
                              {full ? (
                                <Button size="sm" variant="ghost" disabled>
                                  Full · join waitlist
                                </Button>
                              ) : (
                                <Button asChild size="sm">
                                  <Link
                                    href={
                                      `/workshops/${w.id}` as Route
                                    }
                                  >
                                    Sign up
                                    <ArrowRight />
                                  </Link>
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </li>
                )
              })}
            </ul>
          </div>
        </section>

        <section className="bg-cream-50 border-border border-t px-6 py-16">
          <div className="mx-auto max-w-3xl text-center">
            <Globe
              aria-hidden="true"
              className="text-amber-700 mx-auto size-6"
            />
            <h2 className="font-display text-navy-900 mt-4 text-2xl font-bold">
              International cohorts.
            </h2>
            <p className="text-ink-secondary mx-auto mt-3 max-w-xl text-sm leading-relaxed">
              Workshops are scheduled to be reachable from Latin America
              evening hours. Recordings are available for 90 days. SMS
              reminders go out for Twilio-enabled participants (Phase 9).
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
