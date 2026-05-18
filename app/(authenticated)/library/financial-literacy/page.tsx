import type { Metadata } from 'next'
import Link from 'next/link'
import type { Route } from 'next'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, TrendingUp } from '@/components/ui/icons'
import { FINANCIAL_MODULES } from '@/lib/data/financial-literacy'

export const metadata: Metadata = {
  title: 'Financial literacy · Library',
  description:
    'The 10-module financial-literacy curriculum from UPBI — bookkeeping, breakeven, profit model, cash flow, loans.',
}

export default function FinancialLiteracyPage() {
  const totalMin = FINANCIAL_MODULES.reduce((acc, m) => acc + m.readMin, 0)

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
          Library · Financial literacy
        </p>
        <h1 className="font-display text-navy-900 text-3xl font-bold sm:text-4xl">
          The numbers, in plain language.
        </h1>
        <div
          aria-hidden="true"
          className="bg-amber-500 mt-4 h-[3px] w-12 rounded-full"
        />
        <p className="text-ink-secondary mt-4 max-w-2xl text-base leading-relaxed">
          Ten short modules covering everything you need to keep your books,
          price your products, and read your own financials — written for
          entrepreneurs who&apos;ve never had a savings account, much less a
          balance sheet.
        </p>
        <p className="text-ink-muted mt-3 text-xs">
          {FINANCIAL_MODULES.length} modules · ~{totalMin} minutes total
        </p>
      </header>

      <ol className="space-y-3">
        {FINANCIAL_MODULES.map((m) => (
          <li key={m.slug}>
            <Link
              href={`/library/financial-literacy/${m.slug}` as Route}
              className="group bg-cream-50 border-border hover:border-border-strong focus-visible:outline-amber-500 flex items-start gap-4 rounded-md border p-5 transition focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <span
                className="font-display text-navy-900 mt-0.5 inline-block w-10 shrink-0 text-right text-2xl font-bold tabular-nums"
                aria-hidden="true"
              >
                {m.number.toString().padStart(2, '0')}
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="font-display text-navy-900 text-lg font-bold leading-snug">
                  {m.title}
                </h2>
                <p className="text-ink-secondary mt-2 text-sm leading-relaxed">
                  {m.summary}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <Badge variant="muted" className="text-[10px]">
                    ~{m.readMin} min
                  </Badge>
                  {m.relatedSteps && m.relatedSteps.length > 0 && (
                    <Badge variant="outline" className="text-[10px]">
                      Step{m.relatedSteps.length > 1 ? 's' : ''}{' '}
                      {m.relatedSteps.join(', ')}
                    </Badge>
                  )}
                </div>
              </div>
              <ArrowRight
                aria-hidden="true"
                className="text-ink-muted mt-1 size-4 shrink-0 transition group-hover:translate-x-0.5 group-hover:text-amber-700"
              />
            </Link>
          </li>
        ))}
      </ol>

      <Card className="bg-amber-50 border-amber-200 mt-10">
        <CardContent className="flex flex-wrap items-center justify-between gap-4 p-6">
          <div className="flex items-start gap-3">
            <TrendingUp
              aria-hidden="true"
              className="text-amber-700 mt-0.5 size-5 shrink-0"
            />
            <div>
              <p className="text-ink text-sm font-semibold">
                Got numbers in hand?
              </p>
              <p className="text-ink-secondary mt-1 text-sm leading-relaxed">
                Skip the reading and model your business with the profit
                calculator.
              </p>
            </div>
          </div>
          <Button asChild size="sm">
            <Link href={'/tools/profit-model' as Route}>
              Open the profit-model calculator
              <ArrowRight />
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
