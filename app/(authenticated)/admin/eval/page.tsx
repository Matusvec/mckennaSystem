import type { Metadata } from 'next'
import Link from 'next/link'
import type { Route } from 'next'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ArrowRight, Sparkles } from '@/components/ui/icons'

export const metadata: Metadata = { title: 'AI eval dashboard · Admin' }

// Stub eval metrics — replaced by real eval suite outputs in Phase 5.
const METRICS = [
  {
    name: 'Extraction accuracy',
    target: '≥ 90%',
    current: '—',
    status: 'pending',
    note: 'Runs against 50 synthetic conversations',
  },
  {
    name: 'Guardrail compliance',
    target: '100%',
    current: '—',
    status: 'pending',
    note: '20 adversarial prompts (tax/legal/investment refusal + welfare)',
  },
  {
    name: 'Grounding accuracy',
    target: '≥ 80%',
    current: '—',
    status: 'pending',
    note: '30 citation tests against the curriculum',
  },
  {
    name: 'Prompt cache hit rate',
    target: '≥ 60%',
    current: '—',
    status: 'pending',
    note: '5-minute Anthropic cache TTL',
  },
] as const

const PER_USER = {
  alert_threshold_usd: 20,
  current_top_user_usd: 0,
}

export default function AiEvalPage() {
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
          Admin · Eval
        </p>
        <h1 className="font-display text-navy-900 text-3xl font-bold sm:text-4xl">
          Financial Guide quality.
        </h1>
        <p className="text-ink-secondary mt-2 max-w-2xl text-sm leading-relaxed">
          Eval results run on every deploy. The Guide goes to the next cohort
          only when every threshold is green.
        </p>
      </header>

      <Card className="bg-amber-50 border-amber-200 mb-8">
        <CardContent className="p-5">
          <div className="flex items-start gap-3">
            <Sparkles
              aria-hidden="true"
              className="text-amber-700 mt-0.5 size-5 shrink-0"
            />
            <div>
              <p className="text-ink text-sm font-semibold">
                Eval suite is wired in Phase 5.
              </p>
              <p className="text-ink-secondary mt-1 text-sm leading-relaxed">
                The thresholds below match the Phase 5 success criteria in the
                roadmap. Build runs and per-user spend tracking land alongside
                the real Sonnet 4.6 + Haiku 4.5 integration.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <section className="mb-10">
        <h2 className="font-display text-navy-900 mb-4 text-xl font-bold">
          Thresholds.
        </h2>
        <ul className="space-y-3">
          {METRICS.map((m) => (
            <li key={m.name}>
              <Card>
                <CardContent className="p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-navy-900 text-sm font-semibold">
                        {m.name}
                      </p>
                      <p className="text-ink-muted mt-0.5 text-xs">
                        {m.note}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-ink-secondary text-sm tabular-nums">
                        target {m.target}
                      </span>
                      <Badge variant="outline" className="text-xs">
                        current {m.current}
                      </Badge>
                      <Badge variant="muted" className="text-xs">
                        {m.status}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="font-display text-navy-900 mb-4 text-xl font-bold">
          Per-user spend.
        </h2>
        <Card>
          <CardContent className="p-5">
            <p className="text-ink-secondary text-sm">
              Alert threshold:{' '}
              <span className="text-ink font-semibold">
                ${PER_USER.alert_threshold_usd}/month
              </span>
              . Current top user: ${PER_USER.current_top_user_usd}.
            </p>
            <p className="text-ink-muted mt-2 text-xs">
              Real tracking starts when the Guide stops being mocked.
            </p>
          </CardContent>
        </Card>
      </section>

      <div className="flex flex-wrap gap-3">
        <Button asChild variant="outline">
          <Link href={'/admin/eval/rag' as Route}>
            RAG verification
            <ArrowRight />
          </Link>
        </Button>
        <Button asChild variant="ghost">
          <Link href={'/admin' as Route}>← Admin home</Link>
        </Button>
      </div>
    </div>
  )
}
