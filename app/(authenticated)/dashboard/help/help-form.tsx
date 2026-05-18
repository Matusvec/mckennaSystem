'use client'

import * as React from 'react'
import Link from 'next/link'
import type { Route } from 'next'
import { toast } from 'sonner'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'

// Constrained-need menu — Phase 7 success criterion 1.
const NEEDS = [
  { id: 'pricing', label: 'Pricing & revenue strategy' },
  { id: 'operations', label: 'Operations & supply chain' },
  { id: 'marketing', label: 'Marketing & customer acquisition' },
  { id: 'legal', label: 'Legal structure & contracts' },
  { id: 'people', label: 'Hiring & managing first employees' },
  { id: 'finances', label: 'Books, taxes, and accounting' },
  { id: 'product', label: 'Product or service design' },
  { id: 'stuck', label: "I'm stuck — not sure what I need yet" },
] as const

const URGENCY = [
  { id: 'this_week', label: 'This week' },
  { id: 'this_month', label: 'This month' },
  { id: 'when_available', label: 'Whenever a mentor is free' },
] as const

export function HelpRequestForm() {
  const [need, setNeed] = React.useState<string | null>(null)
  const [urgency, setUrgency] = React.useState<string>('this_month')
  const [context, setContext] = React.useState('')
  const [sending, setSending] = React.useState(false)
  const [submitted, setSubmitted] = React.useState(false)

  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!need || context.trim().length < 30) return
    setSending(true)
    setTimeout(() => {
      setSending(false)
      setSubmitted(true)
      toast.success('Request sent to your coordinator.')
    }, 500)
  }

  if (submitted) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <div
            className="bg-amber-100 mx-auto flex size-12 items-center justify-center rounded-full"
            aria-hidden="true"
          >
            <span className="text-amber-700 text-2xl">✓</span>
          </div>
          <h2 className="font-display text-navy-900 mt-5 text-2xl font-bold">
            Request received.
          </h2>
          <p className="text-ink-secondary mx-auto mt-3 max-w-md text-sm leading-relaxed">
            Your coordinator will see the top three mentor matches alongside
            the context you wrote. You&apos;ll get an email when you&apos;ve
            been paired.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Button asChild>
              <Link href={'/dashboard' as Route}>Back to dashboard</Link>
            </Button>
            <Button asChild variant="ghost">
              <Link href={'/cohort' as Route}>See cohort activity</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <form onSubmit={submit}>
      <Card>
        <CardContent className="space-y-6 p-6">
          <fieldset>
            <legend className="text-ink text-sm font-semibold">
              What do you need help with?
            </legend>
            <p className="text-ink-muted mt-1 text-xs">
              Pick the closest fit. You can always change it later.
            </p>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {NEEDS.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => setNeed(n.id)}
                  className={cn(
                    'rounded-md border px-3 py-3 text-left text-sm transition',
                    'focus-visible:outline-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2',
                    need === n.id
                      ? 'border-amber-300 bg-amber-50 text-ink'
                      : 'border-border bg-cream-50 text-ink hover:border-border-strong',
                  )}
                  aria-pressed={need === n.id}
                >
                  {n.label}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="space-y-1.5">
            <Label htmlFor="context">Specific context</Label>
            <textarea
              id="context"
              required
              rows={5}
              minLength={30}
              maxLength={2000}
              value={context}
              onChange={(e) => setContext(e.target.value)}
              placeholder="What exactly are you working on? What have you tried? Mentors prefer specifics."
              className="border-border bg-cream-50 text-ink focus-visible:outline-amber-500 hover:border-border-strong block w-full rounded-md border px-3 py-2.5 text-sm leading-relaxed transition focus-visible:outline-2 focus-visible:outline-offset-2"
            />
            <p className="text-ink-muted text-xs">
              At least 30 characters. {context.length}/2000.
            </p>
          </div>

          <fieldset>
            <legend className="text-ink text-sm font-semibold">
              How soon?
            </legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {URGENCY.map((u) => (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => setUrgency(u.id)}
                  className={cn(
                    'inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold transition',
                    'focus-visible:outline-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2',
                    urgency === u.id
                      ? 'border-amber-300 bg-amber-100 text-ink'
                      : 'border-border bg-cream-50 text-ink-secondary hover:border-border-strong hover:text-ink',
                  )}
                  aria-pressed={urgency === u.id}
                >
                  {u.label}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="border-border border-t pt-5">
            <Button
              type="submit"
              size="lg"
              disabled={!need || context.trim().length < 30 || sending}
            >
              {sending ? 'Sending…' : 'Send request to my coordinator'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </form>
  )
}
