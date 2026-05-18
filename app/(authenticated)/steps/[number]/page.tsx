import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Route } from 'next'
import { getStep, STAGES, STEPS, TOPICS, getTopic } from '@/lib/data/steps'
import {
  Card,
  CardContent,
  CardFooter,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Award,
  MessageCircle,
  ChevronRight,
  BookOpen,
  Sparkles,
  ArrowRight,
} from '@/components/ui/icons'

interface Params {
  params: Promise<{ number: string }>
}

export async function generateMetadata({
  params,
}: Params): Promise<Metadata> {
  const { number } = await params
  const step = getStep(Number.parseInt(number, 10))
  if (!step) return { title: 'Step not found' }
  return {
    title: `Step ${step.number}: ${step.title}`,
  }
}

export default async function StepDetailPage({ params }: Params) {
  const { number } = await params
  const stepNum = Number.parseInt(number, 10)
  const step = getStep(stepNum)
  if (!step) notFound()

  const stage = STAGES[step.stage]
  const topic = TOPICS[getTopic(step.number)]
  const prev = stepNum > 1 ? STEPS[stepNum - 2] : null
  const next = stepNum < STEPS.length ? STEPS[stepNum] : null

  const promptSuggestions = [
    `What does Step ${step.number} actually look like in practice for a ${step.stage}-stage business?`,
    `What's the most common way people get stuck on "${step.title.toLowerCase()}"?`,
    `Walk me through Step ${step.number} like I've never done it before.`,
  ]

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
      <nav className="text-ink-muted mb-6 text-xs">
        <Link
          href={'/steps' as Route}
          className="hover:text-ink-secondary font-semibold uppercase tracking-wide"
        >
          ← All steps
        </Link>
      </nav>

      <header className="mb-8">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="muted" className="text-xs">
            {stage.label} · Steps {stage.range[0]}–{stage.range[1]}
          </Badge>
          <Badge variant="amber" className="text-xs">
            {topic.label}
          </Badge>
          {step.isMilestone && (
            <Badge variant="gold" className="text-xs">
              <Award className="size-3" />
              Milestone
            </Badge>
          )}
        </div>
        <p
          className="text-amber-700 mt-5 text-sm font-semibold uppercase"
          style={{
            letterSpacing: 'var(--tracking-eyebrow)',
            fontFamily: 'var(--font-sans)',
          }}
        >
          Step {step.number}
        </p>
        <h1
          className="font-display text-navy-900 mt-1 text-balance text-3xl font-bold sm:text-4xl"
          style={{ letterSpacing: '-0.02em' }}
        >
          {step.title}
        </h1>
        <div
          aria-hidden="true"
          className="bg-amber-500 mt-5 h-[3px] w-12 rounded-full"
        />
      </header>

      <Card className="mb-6">
        <CardContent className="p-6 sm:p-8">
          <div className="flex items-center gap-2">
            <BookOpen className="text-navy-900 size-4" aria-hidden="true" />
            <p className="text-navy-900 text-sm font-semibold uppercase tracking-wide">
              From Dr. Morris&apos;s lecture
            </p>
          </div>
          <div className="text-ink-secondary mt-4 space-y-3 text-base leading-relaxed">
            <p>
              [Lecture content for Step {step.number} goes here. The
              professor&apos;s explanation will be chunked into the RAG corpus
              and rendered with proper formatting once Phase 3 — Content
              Digitization — completes.]
            </p>
            <p>
              [Subsequent paragraphs of the lecture, the worked example, and
              the &quot;watch out for this&quot; commentary land here.]
            </p>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-cream-50 mb-6">
        <CardContent className="p-6 sm:p-8">
          <div className="flex items-center gap-2">
            <Sparkles className="text-amber-700 size-4" aria-hidden="true" />
            <p className="text-navy-900 text-sm font-semibold uppercase tracking-wide">
              Watch the lecture
            </p>
          </div>
          <div
            className="bg-navy-900 mt-4 flex aspect-video items-center justify-center rounded-md"
            aria-label="Video player placeholder"
          >
            <p className="text-cream-200 text-sm">
              [Video player — pending GATE-08 hosting decision]
            </p>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Button variant="outline" size="sm" disabled>
              Download worksheet
            </Button>
            <Button variant="ghost" size="sm" disabled>
              Mark step complete
            </Button>
          </div>
          <p className="text-ink-muted mt-3 text-xs">
            Worksheet downloads and completion logging wire up in Phase 4.
          </p>
        </CardContent>
      </Card>

      <Card className="bg-navy-900 border-navy-800 mb-6">
        <CardContent className="p-6 sm:p-8">
          <div className="flex items-center gap-2">
            <MessageCircle
              aria-hidden="true"
              className="text-amber-500 size-4"
            />
            <p
              className="text-sm font-semibold uppercase tracking-wide"
              style={{ color: 'var(--color-gold-500)' }}
            >
              Ask about this step
            </p>
          </div>
          <h2 className="font-display text-cream-50 mt-3 text-xl font-bold">
            Talk to the Financial Guide.
          </h2>
          <p className="text-cream-200 mt-2 text-sm leading-relaxed">
            Three suggestions to get the conversation started:
          </p>
          <ul className="mt-4 space-y-2">
            {promptSuggestions.map((p) => (
              <li key={p}>
                <Button
                  asChild
                  variant="ghost"
                  size="sm"
                  className="text-cream-50 hover:text-cream-50 hover:bg-navy-800 h-auto w-full justify-start whitespace-normal py-2.5 text-left"
                >
                  <Link
                    href={`/guide?step=${step.number}&prompt=${encodeURIComponent(p)}` as Route}
                  >
                    <span className="text-amber-500 mr-2 shrink-0">›</span>
                    {p}
                  </Link>
                </Button>
              </li>
            ))}
          </ul>
        </CardContent>
        <CardFooter className="border-navy-800 border-t pt-4">
          <Button asChild size="sm">
            <Link href={`/guide?step=${step.number}` as Route}>
              Open the Guide
              <ArrowRight />
            </Link>
          </Button>
        </CardFooter>
      </Card>

      <nav className="border-border mt-10 flex items-center justify-between gap-3 border-t pt-6">
        {prev ? (
          <Button asChild variant="ghost" size="sm">
            <Link href={`/steps/${prev.number}` as Route}>
              <ChevronRight className="rotate-180" />
              Step {prev.number}
            </Link>
          </Button>
        ) : (
          <span />
        )}
        {next ? (
          <Button asChild variant="outline" size="sm">
            <Link href={`/steps/${next.number}` as Route}>
              Step {next.number}: {next.title.slice(0, 40)}
              {next.title.length > 40 ? '…' : ''}
              <ChevronRight />
            </Link>
          </Button>
        ) : (
          <span />
        )}
      </nav>
    </div>
  )
}

export function generateStaticParams() {
  return STEPS.map((s) => ({ number: s.number.toString() }))
}
