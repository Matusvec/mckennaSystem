'use client'

import * as React from 'react'
import { toast } from 'sonner'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Sparkles } from '@/components/ui/icons'
import { cn } from '@/lib/utils'
import type { Stage } from '@/lib/data/steps'

interface Participant {
  id: string
  name: string
  business: string
  city: string
  stage: Stage
  current_step: number
  last_contact: string
}

interface FormState {
  participant_id: string
  sales: string
  profit: string
  employees: string
  step_change: string
  new_step_number: string
  notes: string
}

const INITIAL: FormState = {
  participant_id: '',
  sales: '',
  profit: '',
  employees: '',
  step_change: '',
  new_step_number: '',
  notes: '',
}

const STAGE_LABEL: Record<Stage, string> = {
  planning: 'Planning',
  launch: 'Launch',
  stabilization: 'Stabilization',
}

export function CoordinatorEntry({
  participants,
}: {
  participants: Participant[]
}) {
  const [state, setState] = React.useState<FormState>(INITIAL)
  const [savedAt, setSavedAt] = React.useState<Date | null>(null)
  const [saving, setSaving] = React.useState(false)
  const [showAdd, setShowAdd] = React.useState(false)

  // Autosave every 5s when there are unsaved changes.
  const dirty = JSON.stringify(state) !== JSON.stringify(INITIAL)
  React.useEffect(() => {
    if (!dirty) return
    const t = setTimeout(() => {
      setSaving(true)
      // Real persistence lands in Phase 2 (server action → Supabase).
      setTimeout(() => {
        setSaving(false)
        setSavedAt(new Date())
      }, 300)
    }, 5000)
    return () => clearTimeout(t)
  }, [state, dirty])

  function setField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setState((s) => ({ ...s, [key]: value }))
  }

  function selectParticipant(id: string) {
    setField('participant_id', id)
  }

  function submitNow() {
    toast.success('Session logged for this participant.')
    setState(INITIAL)
    setSavedAt(null)
  }

  const selected = participants.find((p) => p.id === state.participant_id)

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <aside className="lg:col-span-1">
        <Card>
          <CardContent className="p-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-navy-900 text-xs font-semibold uppercase tracking-wide">
                Participants
              </p>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setShowAdd((v) => !v)}
              >
                + Add
              </Button>
            </div>
            {showAdd && <QuickAdd onClose={() => setShowAdd(false)} />}
            <ul className="space-y-1">
              {participants.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => selectParticipant(p.id)}
                    className={cn(
                      'group flex w-full flex-col items-start rounded-md px-3 py-2.5 text-left transition',
                      'focus-visible:outline-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2',
                      state.participant_id === p.id
                        ? 'bg-amber-100 text-ink'
                        : 'text-ink hover:bg-cream-200',
                    )}
                  >
                    <span className="text-sm font-semibold">{p.name}</span>
                    <span className="text-ink-secondary text-xs">
                      {p.business} · {p.city}
                    </span>
                    <span className="mt-1 flex items-center gap-1.5 text-xs">
                      <Badge variant="muted" className="text-[10px]">
                        {STAGE_LABEL[p.stage]}
                      </Badge>
                      <span className="text-ink-muted">
                        Step {p.current_step}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </aside>

      <section className="lg:col-span-2">
        <Card>
          <CardContent className="p-6">
            {selected ? (
              <div className="mb-6">
                <p className="font-display text-navy-900 text-2xl font-bold">
                  {selected.name}
                </p>
                <p className="text-ink-secondary mt-0.5 text-sm">
                  {selected.business} · {selected.city} ·{' '}
                  {STAGE_LABEL[selected.stage]} stage · Step{' '}
                  {selected.current_step}
                </p>
                <p className="text-ink-muted mt-1 text-xs">
                  Last contact: {selected.last_contact}
                </p>
              </div>
            ) : (
              <p className="text-ink-muted mb-6 text-sm">
                Pick a participant from the list to start logging.
              </p>
            )}

            <fieldset
              disabled={!selected}
              className="space-y-6 disabled:opacity-50"
            >
              <div className="grid gap-5 sm:grid-cols-3">
                <div className="space-y-1.5">
                  <Label htmlFor="sales">Monthly sales</Label>
                  <Input
                    id="sales"
                    inputMode="decimal"
                    placeholder="$"
                    value={state.sales}
                    onChange={(e) => setField('sales', e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="profit">Monthly profit</Label>
                  <Input
                    id="profit"
                    inputMode="decimal"
                    placeholder="$"
                    value={state.profit}
                    onChange={(e) => setField('profit', e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="employees">Employees</Label>
                  <Input
                    id="employees"
                    inputMode="numeric"
                    placeholder="0"
                    value={state.employees}
                    onChange={(e) => setField('employees', e.target.value)}
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="step_change">Step status change</Label>
                  <select
                    id="step_change"
                    value={state.step_change}
                    onChange={(e) => setField('step_change', e.target.value)}
                    className="border-border bg-cream-50 text-ink focus-visible:outline-amber-500 hover:border-border-strong block h-10 w-full rounded-md border px-3 text-sm transition focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    <option value="">No change</option>
                    <option value="started">Started a new step</option>
                    <option value="completed">Completed current step</option>
                    <option value="stuck">Stuck — needs help</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="new_step_number">New step number</Label>
                  <Input
                    id="new_step_number"
                    inputMode="numeric"
                    placeholder="e.g. 29"
                    value={state.new_step_number}
                    onChange={(e) =>
                      setField('new_step_number', e.target.value)
                    }
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="notes">Session notes</Label>
                <textarea
                  id="notes"
                  rows={4}
                  value={state.notes}
                  onChange={(e) => setField('notes', e.target.value)}
                  className="border-border bg-cream-50 text-ink focus-visible:outline-amber-500 hover:border-border-strong block w-full rounded-md border px-3 py-2.5 text-sm leading-relaxed transition focus-visible:outline-2 focus-visible:outline-offset-2"
                  placeholder="What did you cover? What did they commit to before the next call?"
                />
              </div>

              <div className="border-border flex flex-wrap items-center justify-between gap-3 border-t pt-5">
                <p
                  className="text-ink-muted flex items-center gap-2 text-xs"
                  aria-live="polite"
                >
                  {saving ? (
                    <>
                      <Sparkles className="size-3" /> Saving draft…
                    </>
                  ) : savedAt ? (
                    <>Saved {timeAgo(savedAt)}</>
                  ) : dirty ? (
                    <>Unsaved · autosaves in 5s</>
                  ) : (
                    <>No changes yet</>
                  )}
                </p>
                <div className="flex gap-3">
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => setState(INITIAL)}
                    disabled={!dirty}
                  >
                    Discard
                  </Button>
                  <Button
                    type="button"
                    onClick={submitNow}
                    disabled={!selected}
                  >
                    Log session
                  </Button>
                </div>
              </div>
            </fieldset>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}

function QuickAdd({ onClose }: { onClose: () => void }) {
  return (
    <div className="bg-cream-100 border-border mb-3 space-y-2 rounded-md border p-3">
      <p className="text-ink text-sm font-semibold">Quick add</p>
      <Input placeholder="Full name" />
      <Input placeholder="Email" type="email" />
      <Input placeholder="City" />
      <div className="flex gap-2 pt-1">
        <Button type="button" size="sm" onClick={onClose}>
          Add
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={onClose}>
          Cancel
        </Button>
      </div>
      <p className="text-ink-muted text-xs">
        Real submission lands in Phase 2.
      </p>
    </div>
  )
}

function timeAgo(d: Date): string {
  const seconds = Math.round((Date.now() - d.getTime()) / 1000)
  if (seconds < 60) return 'just now'
  if (seconds < 3600) return `${Math.round(seconds / 60)}m ago`
  return d.toLocaleTimeString()
}
