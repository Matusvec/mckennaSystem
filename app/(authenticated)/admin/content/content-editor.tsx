'use client'

import * as React from 'react'
import { toast } from 'sonner'
import { STEPS, STAGES, type Stage } from '@/lib/data/steps'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Award } from '@/components/ui/icons'
import { cn } from '@/lib/utils'

interface DraftState {
  lecture: string
  video_url: string
  worksheet_url: string
}

const EMPTY_DRAFT: DraftState = {
  lecture: '',
  video_url: '',
  worksheet_url: '',
}

export function ContentEditor() {
  const [selected, setSelected] = React.useState(STEPS[0].number)
  const [drafts, setDrafts] = React.useState<Record<number, DraftState>>({})
  const [stageFilter, setStageFilter] = React.useState<Stage | 'all'>('all')

  const step = STEPS[selected - 1]
  const draft = drafts[selected] ?? EMPTY_DRAFT
  const filtered = STEPS.filter(
    (s) => stageFilter === 'all' || s.stage === stageFilter,
  )

  function setField<K extends keyof DraftState>(key: K, value: DraftState[K]) {
    setDrafts((d) => ({
      ...d,
      [selected]: { ...(d[selected] ?? EMPTY_DRAFT), [key]: value },
    }))
  }

  function submitForReview() {
    toast.success(
      `Step ${selected} draft sent to [PROFESSOR NAME] for review.`,
    )
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <aside className="lg:col-span-1">
        <Card>
          <CardContent className="p-4">
            <div className="mb-3 flex flex-wrap gap-1.5">
              {(['all', 'planning', 'launch', 'stabilization'] as const).map(
                (s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setStageFilter(s)}
                    className={cn(
                      'rounded px-2 py-1 text-xs font-semibold transition',
                      stageFilter === s
                        ? 'bg-navy-900 text-cream-50'
                        : 'text-ink-secondary hover:bg-cream-200',
                    )}
                  >
                    {s === 'all' ? 'All' : STAGES[s].label}
                  </button>
                ),
              )}
            </div>
            <ul className="max-h-[60vh] space-y-0.5 overflow-y-auto">
              {filtered.map((s) => {
                const hasDraft = drafts[s.number] !== undefined
                return (
                  <li key={s.number}>
                    <button
                      type="button"
                      onClick={() => setSelected(s.number)}
                      className={cn(
                        'flex w-full items-start gap-2 rounded-md px-2 py-1.5 text-left text-xs transition',
                        'focus-visible:outline-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2',
                        selected === s.number
                          ? 'bg-amber-100 text-ink'
                          : 'text-ink hover:bg-cream-200',
                      )}
                    >
                      <span className="font-display text-ink-secondary w-6 shrink-0 tabular-nums">
                        {s.number}
                      </span>
                      <span className="min-w-0 flex-1 truncate">{s.title}</span>
                      {hasDraft && (
                        <span
                          className="bg-amber-500 size-1.5 shrink-0 rounded-full"
                          aria-label="Has unsaved draft"
                        />
                      )}
                      {s.isMilestone && (
                        <Award
                          className="text-gold-700 size-3 shrink-0"
                          aria-label="Milestone"
                        />
                      )}
                    </button>
                  </li>
                )
              })}
            </ul>
          </CardContent>
        </Card>
      </aside>

      <section className="lg:col-span-2">
        <Card>
          <CardContent className="space-y-5 p-6">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="muted" className="text-xs">
                  {STAGES[step.stage].label}
                </Badge>
                {step.isMilestone && (
                  <Badge variant="gold" className="text-xs">
                    <Award className="size-3" />
                    Milestone
                  </Badge>
                )}
                {step.category && (
                  <Badge variant="outline" className="text-xs">
                    {step.category}
                  </Badge>
                )}
              </div>
              <p className="text-amber-700 mt-3 text-xs font-semibold uppercase tracking-wide">
                Step {step.number}
              </p>
              <h2 className="font-display text-navy-900 text-2xl font-bold">
                {step.title}
              </h2>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="lecture">Lecture text</Label>
              <textarea
                id="lecture"
                rows={12}
                value={draft.lecture}
                onChange={(e) => setField('lecture', e.target.value)}
                placeholder="Paste or write the professor's lecture text for this step. Markdown is supported."
                className="border-border bg-cream-50 text-ink focus-visible:outline-amber-500 hover:border-border-strong block w-full rounded-md border px-3 py-2.5 text-sm leading-relaxed transition focus-visible:outline-2 focus-visible:outline-offset-2"
              />
              <p className="text-ink-muted text-xs">
                {draft.lecture.length} chars · feeds the RAG corpus once
                published.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="video_url">Video URL</Label>
                <Input
                  id="video_url"
                  type="url"
                  value={draft.video_url}
                  onChange={(e) => setField('video_url', e.target.value)}
                  placeholder="Pending GATE-08 hosting decision"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="worksheet_url">Worksheet URL</Label>
                <Input
                  id="worksheet_url"
                  type="url"
                  value={draft.worksheet_url}
                  onChange={(e) => setField('worksheet_url', e.target.value)}
                  placeholder="Supabase Storage signed URL"
                />
              </div>
            </div>

            <div className="border-border flex flex-wrap items-center justify-between gap-3 border-t pt-5">
              <p className="text-ink-muted text-xs">
                Changes are versioned. Nothing ships to entrepreneurs until
                [PROFESSOR NAME] approves the draft.
              </p>
              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() =>
                    setDrafts((d) => {
                      const next = { ...d }
                      delete next[selected]
                      return next
                    })
                  }
                  disabled={drafts[selected] === undefined}
                >
                  Discard draft
                </Button>
                <Button
                  type="button"
                  onClick={submitForReview}
                  disabled={drafts[selected] === undefined}
                >
                  Send for review
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
