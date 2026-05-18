import type { Metadata } from 'next'
import Link from 'next/link'
import type { Route } from 'next'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  ArrowRight,
  BookOpen,
  Sparkles,
  TrendingUp,
  Users,
} from '@/components/ui/icons'

export const metadata: Metadata = { title: 'Library' }

const SECTIONS = [
  {
    href: '/library/intro-track',
    icon: Sparkles,
    title: 'Intro track — 17 videos',
    description:
      "Dr. Morris's lecture series on the entrepreneurial mindset. Start here if it's your first cohort.",
    badge: '~3 hours',
  },
  {
    href: '/library/financial-literacy',
    icon: TrendingUp,
    title: 'Financial literacy — 10 modules',
    description:
      "Bookkeeping, breakeven, profit model, cash flow, loans. The financial foundation every cohort needs.",
    badge: '~80 minutes',
  },
  {
    href: '/programs',
    icon: BookOpen,
    title: 'The 80 Steps',
    description:
      'The full curriculum, browsable by stage or topic. Lecture, video, and worksheet for each step.',
    badge: '80 steps',
  },
  {
    href: '/tools/profit-model',
    icon: Users,
    title: 'Profit model calculator',
    description:
      "Native rebuild of the Newton calculator from igniteupbi.org. Model your business's revenue, costs, and breakeven in one screen.",
    badge: 'Tool',
  },
]

export default function LibraryPage() {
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
          The library
        </p>
        <h1 className="font-display text-navy-900 text-3xl font-bold sm:text-4xl">
          Everything in one place.
        </h1>
        <div
          aria-hidden="true"
          className="bg-amber-500 mt-4 h-[3px] w-12 rounded-full"
        />
        <p className="text-ink-secondary mt-4 max-w-2xl text-base leading-relaxed">
          The lectures, the curriculum, the financial-literacy modules, and
          the profit-model calculator. Browse anything any time —
          you&apos;re an Ignite participant, not a customer.
        </p>
      </header>

      <div className="grid gap-5 sm:grid-cols-2">
        {SECTIONS.map((s) => (
          <Link
            key={s.href}
            href={s.href as Route}
            className="group bg-cream-50 border-border hover:border-border-strong hover:shadow-warm-md focus-visible:outline-amber-500 block rounded-lg border p-7 transition focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <div className="flex items-start justify-between gap-3">
              <s.icon className="text-amber-700 size-6" aria-hidden="true" />
              <span className="text-ink-muted text-xs font-semibold uppercase tracking-wide">
                {s.badge}
              </span>
            </div>
            <h2 className="font-display text-navy-900 mt-4 text-xl font-bold">
              {s.title}
            </h2>
            <p className="text-ink-secondary mt-3 text-sm leading-relaxed">
              {s.description}
            </p>
            <span className="text-amber-700 mt-5 inline-flex items-center gap-1 text-sm font-semibold group-hover:gap-2">
              Open <ArrowRight className="size-3.5" />
            </span>
          </Link>
        ))}
      </div>

      <Card className="bg-navy-900 border-navy-800 mt-10 overflow-hidden">
        <CardContent className="grid gap-6 p-8 lg:grid-cols-3 lg:items-center">
          <div className="lg:col-span-2">
            <p
              className="mb-2 text-xs font-semibold uppercase"
              style={{
                color: 'var(--color-gold-500)',
                letterSpacing: 'var(--tracking-eyebrow)',
                fontFamily: 'var(--font-sans)',
              }}
            >
              Financial Guide
            </p>
            <h2 className="font-display text-cream-50 text-2xl font-bold">
              Don&apos;t feel like reading?
            </h2>
            <p className="text-cream-200 mt-2 text-sm leading-relaxed">
              Ask the Guide — it knows the entire library and will point you
              at the right module or step for what you&apos;re actually
              working on right now.
            </p>
          </div>
          <div className="flex lg:justify-end">
            <Button asChild size="lg">
              <Link href={'/guide' as Route}>
                Open the Guide <ArrowRight />
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
