'use client'

import * as React from 'react'
import { toast } from 'sonner'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'

interface Preferences {
  email_weekly_summary: boolean
  email_milestone_celebrations: boolean
  email_cohort_activity: boolean
  email_coordinator_messages: boolean
  show_cohort_median: boolean
  show_todays_focus: boolean
  ai_consent: boolean
  language: 'en' | 'es' | 'sw'
}

const DEFAULTS: Preferences = {
  email_weekly_summary: true,
  email_milestone_celebrations: true,
  email_cohort_activity: false,
  email_coordinator_messages: true,
  show_cohort_median: true,
  show_todays_focus: true,
  ai_consent: false,
  language: 'en',
}

const LANGUAGES: { value: Preferences['language']; label: string }[] = [
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Español (Spanish)' },
  { value: 'sw', label: 'Kiswahili (Swahili)' },
]

export function PreferencesForm() {
  const [prefs, setPrefs] = React.useState<Preferences>(DEFAULTS)
  const [saving, setSaving] = React.useState(false)
  const [baseline, setBaseline] = React.useState<Preferences>(DEFAULTS)
  const dirty = JSON.stringify(prefs) !== JSON.stringify(baseline)

  function toggle<K extends keyof Preferences>(key: K) {
    setPrefs((p) => ({ ...p, [key]: !p[key] } as Preferences))
  }

  function save() {
    setSaving(true)
    setTimeout(() => {
      setSaving(false)
      setBaseline(prefs)
      toast.success('Preferences saved.')
    }, 400)
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        save()
      }}
      className="space-y-6"
    >
      <Section
        title="Email"
        description="What we should write to you about."
      >
        <Toggle
          id="email_weekly_summary"
          label="Weekly progress summary"
          description="Sundays at 7pm local time. What you completed, what's next."
          checked={prefs.email_weekly_summary}
          onChange={() => toggle('email_weekly_summary')}
        />
        <Toggle
          id="email_milestone_celebrations"
          label="Milestone celebrations"
          description="Email when you hit Steps 28, 33, 48, 49, 58, or 78."
          checked={prefs.email_milestone_celebrations}
          onChange={() => toggle('email_milestone_celebrations')}
        />
        <Toggle
          id="email_cohort_activity"
          label="Cohort activity digest"
          description="Weekly. Anonymized — never named individuals."
          checked={prefs.email_cohort_activity}
          onChange={() => toggle('email_cohort_activity')}
        />
        <Toggle
          id="email_coordinator_messages"
          label="Coordinator messages"
          description="Direct notes from your coordinator. We recommend leaving this on."
          checked={prefs.email_coordinator_messages}
          onChange={() => toggle('email_coordinator_messages')}
        />
      </Section>

      <Section
        title="Dashboard"
        description="What appears on your home screen."
      >
        <Toggle
          id="show_todays_focus"
          label="Show Today's Focus"
          description="The personalized daily-priority widget."
          checked={prefs.show_todays_focus}
          onChange={() => toggle('show_todays_focus')}
        />
        <Toggle
          id="show_cohort_median"
          label="Show cohort median"
          description="See where your cohort is on average. Not a leaderboard — just context."
          checked={prefs.show_cohort_median}
          onChange={() => toggle('show_cohort_median')}
        />
      </Section>

      <Section
        title="AI consent"
        description="Required before the Financial Guide can write notes to your record."
      >
        <Toggle
          id="ai_consent"
          label="Allow the Financial Guide to log session notes"
          description={
            <>
              When on: the Guide can save short summaries of your
              conversations to your participant record (with confirmation).
              When off: chat is ephemeral. You can change this any time.
            </>
          }
          checked={prefs.ai_consent}
          onChange={() => toggle('ai_consent')}
        />
      </Section>

      <Section
        title="Language"
        description="UI strings and email translations."
      >
        <fieldset>
          <legend className="sr-only">Language</legend>
          <div className="space-y-2">
            {LANGUAGES.map((l) => (
              <label
                key={l.value}
                className={cn(
                  'border-border bg-cream-50 hover:border-border-strong flex cursor-pointer items-center gap-3 rounded-md border px-4 py-3 transition',
                  prefs.language === l.value &&
                    'border-amber-300 bg-amber-50',
                )}
              >
                <input
                  type="radio"
                  name="language"
                  value={l.value}
                  checked={prefs.language === l.value}
                  onChange={() =>
                    setPrefs((p) => ({ ...p, language: l.value }))
                  }
                  className="accent-amber-500 size-4 shrink-0"
                />
                <span className="text-ink text-sm font-medium">{l.label}</span>
                {l.value === 'sw' && (
                  <span className="text-ink-muted ml-auto text-xs">
                    available in Phase 8
                  </span>
                )}
              </label>
            ))}
          </div>
        </fieldset>
      </Section>

      <div className="border-border flex flex-wrap items-center justify-between gap-3 border-t pt-5">
        <p className="text-ink-muted text-xs">
          Persistence wires up in Phase 4 (writes to a `notification_prefs`
          table).
        </p>
        <div className="flex gap-3">
          <Button
            type="button"
            variant="ghost"
            onClick={() => setPrefs(baseline)}
            disabled={!dirty || saving}
          >
            Discard
          </Button>
          <Button type="submit" disabled={!dirty || saving}>
            {saving ? 'Saving…' : 'Save preferences'}
          </Button>
        </div>
      </div>
    </form>
  )
}

function Section({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <Card>
      <CardContent className="space-y-4 p-6">
        <header>
          <p className="font-display text-navy-900 text-lg font-bold">{title}</p>
          <p className="text-ink-secondary mt-1 text-sm">{description}</p>
        </header>
        <div className="space-y-3">{children}</div>
      </CardContent>
    </Card>
  )
}

function Toggle({
  id,
  label,
  description,
  checked,
  onChange,
}: {
  id: string
  label: string
  description: React.ReactNode
  checked: boolean
  onChange: () => void
}) {
  return (
    <div className="border-border bg-cream-50 flex items-start gap-4 rounded-md border p-4">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={onChange}
        id={id}
        className={cn(
          'mt-0.5 inline-flex h-6 w-10 shrink-0 items-center rounded-full transition',
          'focus-visible:outline-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2',
          checked ? 'bg-amber-500' : 'bg-cream-300',
        )}
      >
        <span
          className={cn(
            'bg-cream-50 inline-block size-5 transform rounded-full transition',
            checked ? 'translate-x-4' : 'translate-x-0.5',
          )}
          aria-hidden="true"
        />
      </button>
      <div className="min-w-0 flex-1">
        <Label
          htmlFor={id}
          className="text-ink cursor-pointer text-sm font-semibold"
        >
          {label}
        </Label>
        <p className="text-ink-secondary mt-1 text-xs leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  )
}
