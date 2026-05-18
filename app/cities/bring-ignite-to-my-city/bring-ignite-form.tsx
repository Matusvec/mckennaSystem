'use client'

import * as React from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { submitBringIgnite } from './actions'

const ORGANIZATION_TYPES = [
  { value: 'university', label: 'University / entrepreneurship center' },
  { value: 'cdo', label: 'Community development organization' },
  { value: 'city', label: 'City / municipal economic development' },
  { value: 'nonprofit', label: 'Nonprofit serving entrepreneurs' },
  { value: 'other', label: 'Something else' },
]

const TIMEFRAMES = [
  { value: 'next_quarter', label: 'In the next 3 months' },
  { value: 'this_year', label: 'Within a year' },
  { value: 'exploring', label: "Just exploring — no timeline yet" },
]

export function BringIgniteForm() {
  const [pending, startTransition] = React.useTransition()
  const formRef = React.useRef<HTMLFormElement>(null)

  function action(formData: FormData) {
    startTransition(async () => {
      const result = await submitBringIgnite(formData)
      if (result.ok) {
        toast.success(
          "Thanks — Dr. Morris will be in touch directly within a week.",
        )
        formRef.current?.reset()
      } else {
        toast.error(result.message ?? 'Something went wrong. Try again?')
      }
    })
  }

  return (
    <form ref={formRef} action={action} className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="name">Your name</Label>
          <Input id="name" name="name" required autoComplete="name" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
          />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="organization">Organization</Label>
          <Input
            id="organization"
            name="organization"
            required
            placeholder="University / nonprofit / city office"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="role">Your role</Label>
          <Input
            id="role"
            name="role"
            required
            placeholder="Director, coordinator, founder, etc."
          />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="city">City &amp; country</Label>
          <Input
            id="city"
            name="city"
            required
            placeholder="The city where you'd host the cohort"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="org_type">Organization type</Label>
          <select
            id="org_type"
            name="org_type"
            required
            defaultValue=""
            className="border-border bg-cream-50 text-ink focus-visible:outline-amber-500 hover:border-border-strong block h-10 w-full rounded-md border px-3 text-sm transition focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <option value="" disabled>
              Pick the closest fit
            </option>
            {ORGANIZATION_TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="timeframe">When are you hoping to launch?</Label>
        <select
          id="timeframe"
          name="timeframe"
          required
          defaultValue=""
          className="border-border bg-cream-50 text-ink focus-visible:outline-amber-500 hover:border-border-strong block h-10 w-full rounded-md border px-3 text-sm transition focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <option value="" disabled>
            Pick the closest fit
          </option>
          {TIMEFRAMES.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="context">About your local context</Label>
        <textarea
          id="context"
          name="context"
          required
          rows={6}
          minLength={50}
          maxLength={4000}
          className="border-border bg-cream-50 text-ink focus-visible:outline-amber-500 hover:border-border-strong block w-full rounded-md border px-3 py-2.5 text-sm leading-relaxed transition focus-visible:outline-2 focus-visible:outline-offset-2"
          placeholder="Who do you serve? What's already happening locally for entrepreneurs? What's missing? What kind of cohort size are you thinking?"
        />
        <p className="text-ink-muted text-xs">
          At least 50 characters — give Dr. Morris enough to write back
          specifically rather than with a form letter.
        </p>
      </div>
      <Button type="submit" size="lg" disabled={pending}>
        {pending ? 'Sending…' : 'Send inquiry to Dr. Morris'}
      </Button>
    </form>
  )
}
