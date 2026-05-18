'use client'

import * as React from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ArrowRight, ChevronRight } from '@/components/ui/icons'
import { cn } from '@/lib/utils'
import { submitApplication } from './actions'

const STEPS = [
  { id: 'you', label: 'About you' },
  { id: 'business', label: 'About your business' },
  { id: 'now', label: 'Where you are now' },
  { id: 'consent', label: 'Final consent' },
] as const

type StepId = (typeof STEPS)[number]['id']

const STAGE_OPTIONS = [
  { value: 'idea', label: 'Idea — not yet started' },
  { value: 'planning', label: 'Planning — preparing to launch' },
  { value: 'launched', label: 'Launched — recently started selling' },
  { value: 'scaling', label: 'Scaling — operating for a year or more' },
]

const REVENUE_OPTIONS = [
  { value: 'none', label: 'No revenue yet' },
  { value: 'lt_1k', label: 'Under $1,000 / month' },
  { value: '1k_5k', label: '$1,000–$5,000 / month' },
  { value: '5k_25k', label: '$5,000–$25,000 / month' },
  { value: '25k_plus', label: 'Over $25,000 / month' },
]

const INDUSTRY_OPTIONS = [
  'Food & beverage',
  'Retail',
  'Services',
  'Manufacturing',
  'Technology',
  'Arts & creative',
  'Other',
]

interface FormState {
  name: string
  email: string
  city: string
  country: string
  business_name: string
  stage: string
  industry: string
  revenue: string
  biggest_thing: string
  ferpa_consent: boolean
}

const INITIAL: FormState = {
  name: '',
  email: '',
  city: '',
  country: '',
  business_name: '',
  stage: '',
  industry: '',
  revenue: '',
  biggest_thing: '',
  ferpa_consent: false,
}

export function ApplyForm() {
  const [stepIndex, setStepIndex] = React.useState(0)
  const [state, setState] = React.useState<FormState>(INITIAL)
  const [pending, startTransition] = React.useTransition()
  const [submitted, setSubmitted] = React.useState(false)

  const currentStep: StepId = STEPS[stepIndex].id
  const progressPct = ((stepIndex + 1) / STEPS.length) * 100

  function setField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setState((s) => ({ ...s, [key]: value }))
  }

  function canAdvance(): boolean {
    if (currentStep === 'you') {
      return Boolean(
        state.name && state.email && state.city && state.country,
      )
    }
    if (currentStep === 'business') {
      return Boolean(
        state.business_name &&
          state.stage &&
          state.industry &&
          state.revenue,
      )
    }
    if (currentStep === 'now') {
      return state.biggest_thing.trim().length >= 30
    }
    if (currentStep === 'consent') return state.ferpa_consent
    return false
  }

  function next() {
    if (stepIndex < STEPS.length - 1) setStepIndex((i) => i + 1)
  }
  function back() {
    if (stepIndex > 0) setStepIndex((i) => i - 1)
  }

  function submit() {
    startTransition(async () => {
      const result = await submitApplication(state)
      if (result.ok) {
        toast.success('Application received. Check your email for a tracking link.')
        setSubmitted(true)
      } else {
        toast.error(result.message ?? "Couldn't submit. Try again?")
      }
    })
  }

  if (submitted) {
    return (
      <div className="bg-cream-50 border-border rounded-lg border p-10 text-center shadow-warm-sm">
        <div
          className="bg-amber-100 mx-auto flex size-12 items-center justify-center rounded-full"
          aria-hidden="true"
        >
          <span className="text-amber-700 text-2xl">✓</span>
        </div>
        <h2 className="font-display text-navy-900 mt-5 text-2xl font-bold">
          Application received.
        </h2>
        <p className="text-ink-secondary mt-3 text-base leading-relaxed">
          We&apos;ll review every section and reply to{' '}
          <span className="text-ink font-semibold">{state.email}</span>{' '}
          within 5 business days. You&apos;ll get a magic link to track
          your status.
        </p>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-8">
        <div className="text-ink-muted mb-2 flex items-center justify-between text-xs font-semibold uppercase tracking-wide">
          <span>
            Step {stepIndex + 1} of {STEPS.length}
          </span>
          <span>{STEPS[stepIndex].label}</span>
        </div>
        <div className="bg-cream-300 h-1 overflow-hidden rounded-full">
          <motion.div
            className="bg-amber-500 h-full"
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        </div>
      </div>

      <div className="bg-cream-50 border-border rounded-lg border p-8 shadow-warm-sm">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.2 }}
          >
            {currentStep === 'you' && (
              <YouStep state={state} setField={setField} />
            )}
            {currentStep === 'business' && (
              <BusinessStep state={state} setField={setField} />
            )}
            {currentStep === 'now' && (
              <NowStep state={state} setField={setField} />
            )}
            {currentStep === 'consent' && (
              <ConsentStep state={state} setField={setField} />
            )}
          </motion.div>
        </AnimatePresence>

        <div
          className={cn(
            'mt-8 flex items-center gap-3',
            stepIndex === 0 ? 'justify-end' : 'justify-between',
          )}
        >
          {stepIndex > 0 && (
            <Button
              type="button"
              variant="ghost"
              onClick={back}
              disabled={pending}
            >
              Back
            </Button>
          )}
          {stepIndex < STEPS.length - 1 ? (
            <Button
              type="button"
              onClick={next}
              disabled={!canAdvance()}
              size="lg"
            >
              Continue
              <ChevronRight />
            </Button>
          ) : (
            <Button
              type="button"
              onClick={submit}
              disabled={!canAdvance() || pending}
              size="lg"
            >
              {pending ? 'Submitting…' : 'Submit application'}
              <ArrowRight />
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

interface StepProps {
  state: FormState
  setField: <K extends keyof FormState>(k: K, v: FormState[K]) => void
}

function YouStep({ state, setField }: StepProps) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-navy-900 text-2xl font-bold">
          About you.
        </h2>
        <p className="text-ink-secondary mt-1 text-sm">
          The basics. Two minutes.
        </p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="name">Full name</Label>
          <Input
            id="name"
            autoComplete="name"
            value={state.name}
            onChange={(e) => setField('name', e.target.value)}
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            value={state.email}
            onChange={(e) => setField('email', e.target.value)}
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="city">City</Label>
          <Input
            id="city"
            autoComplete="address-level2"
            value={state.city}
            onChange={(e) => setField('city', e.target.value)}
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="country">Country</Label>
          <Input
            id="country"
            autoComplete="country-name"
            value={state.country}
            onChange={(e) => setField('country', e.target.value)}
            required
          />
        </div>
      </div>
    </div>
  )
}

function BusinessStep({ state, setField }: StepProps) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-navy-900 text-2xl font-bold">
          About your business.
        </h2>
        <p className="text-ink-secondary mt-1 text-sm">
          Where it is, what it does. No need to overthink the answers.
        </p>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="business_name">Business name</Label>
        <Input
          id="business_name"
          value={state.business_name}
          onChange={(e) => setField('business_name', e.target.value)}
          required
          placeholder="If you don't have one yet, that's fine — write what you're calling it for now."
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="stage">Where is the business?</Label>
        <Select
          id="stage"
          value={state.stage}
          onChange={(v) => setField('stage', v)}
          options={STAGE_OPTIONS}
          placeholder="Pick the closest fit"
        />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="industry">Industry</Label>
          <Select
            id="industry"
            value={state.industry}
            onChange={(v) => setField('industry', v)}
            options={INDUSTRY_OPTIONS.map((v) => ({ value: v, label: v }))}
            placeholder="Closest match"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="revenue">Monthly revenue</Label>
          <Select
            id="revenue"
            value={state.revenue}
            onChange={(v) => setField('revenue', v)}
            options={REVENUE_OPTIONS}
            placeholder="Roughly"
          />
        </div>
      </div>
    </div>
  )
}

function NowStep({ state, setField }: StepProps) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-navy-900 text-2xl font-bold">
          Where are you now?
        </h2>
        <p className="text-ink-secondary mt-1 text-sm">
          One question. Be specific.
        </p>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="biggest_thing">
          What&apos;s the single biggest thing you&apos;re working on this
          month?
        </Label>
        <textarea
          id="biggest_thing"
          required
          rows={6}
          minLength={30}
          maxLength={2000}
          value={state.biggest_thing}
          onChange={(e) => setField('biggest_thing', e.target.value)}
          className="border-border bg-cream-50 text-ink focus-visible:outline-amber-500 hover:border-border-strong block w-full rounded-md border px-3 py-2.5 text-sm leading-relaxed transition focus-visible:outline-2 focus-visible:outline-offset-2"
          placeholder="A specific problem, decision, or goal — not a general aspiration."
        />
        <p className="text-ink-muted text-xs">
          At least 30 characters. {state.biggest_thing.length}/2000.
        </p>
      </div>
    </div>
  )
}

function ConsentStep({ state, setField }: StepProps) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-navy-900 text-2xl font-bold">
          One last thing.
        </h2>
      </div>
      <div className="bg-cream-100 border-border rounded-md border p-5 text-sm leading-relaxed">
        <p className="text-ink">
          By submitting, you confirm that the information above is accurate
          and that the McKenna Center may contact you about your application
          and (if accepted) about the program itself.
        </p>
        <p className="text-ink-secondary mt-3">
          Educational records are protected under FERPA. We won&apos;t share
          your individual data outside the program team. Full privacy details
          will be linked from your dashboard if you&apos;re accepted.
        </p>
      </div>
      <label className="text-ink flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
        <input
          type="checkbox"
          checked={state.ferpa_consent}
          onChange={(e) => setField('ferpa_consent', e.target.checked)}
          required
          className="accent-amber-500 mt-1 size-4 shrink-0"
        />
        <span>
          Yes, I understand and would like to apply to the next Ignite cohort.
        </span>
      </label>
    </div>
  )
}

interface SelectProps {
  id: string
  value: string
  onChange: (v: string) => void
  options: { value: string; label: string }[]
  placeholder?: string
}

function Select({ id, value, onChange, options, placeholder }: SelectProps) {
  return (
    <select
      id={id}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="border-border bg-cream-50 text-ink focus-visible:outline-amber-500 hover:border-border-strong block h-10 w-full rounded-md border px-3 text-sm transition focus-visible:outline-2 focus-visible:outline-offset-2"
      required
    >
      <option value="" disabled>
        {placeholder ?? 'Select…'}
      </option>
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  )
}
