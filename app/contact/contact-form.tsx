'use client'

import * as React from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { submitContact } from './actions'

const INQUIRY_TYPES = [
  { value: 'apply', label: 'Applying to Ignite' },
  { value: 'mentor', label: 'Mentoring an entrepreneur' },
  { value: 'donate', label: 'Supporting the program' },
  { value: 'press', label: 'Press / media' },
  { value: 'other', label: 'Something else' },
] as const

export function ContactForm() {
  const [pending, startTransition] = React.useTransition()
  const formRef = React.useRef<HTMLFormElement>(null)

  function action(formData: FormData) {
    startTransition(async () => {
      const result = await submitContact(formData)
      if (result.ok) {
        toast.success(
          "Thanks — we'll be in touch within 2 business days.",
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
      <div className="space-y-1.5">
        <Label htmlFor="inquiry">What&apos;s this about?</Label>
        <select
          id="inquiry"
          name="inquiry"
          required
          className="border-border bg-cream-50 text-ink focus-visible:outline-amber-500 hover:border-border-strong block h-10 w-full rounded-md border px-3 text-sm transition focus-visible:outline-2 focus-visible:outline-offset-2"
          defaultValue=""
        >
          <option value="" disabled>
            Pick the closest fit
          </option>
          {INQUIRY_TYPES.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="message">Your message</Label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          minLength={20}
          maxLength={4000}
          className="border-border bg-cream-50 text-ink focus-visible:outline-amber-500 hover:border-border-strong block w-full rounded-md border px-3 py-2.5 text-sm leading-relaxed transition focus-visible:outline-2 focus-visible:outline-offset-2"
          placeholder="Anything from a quick question to a long story. We read every one."
        />
        <p className="text-ink-muted text-xs">
          Please don&apos;t include sensitive personal information (SSN, tax
          ID, bank details).
        </p>
      </div>
      <Button type="submit" size="lg" disabled={pending}>
        {pending ? 'Sending…' : 'Send message'}
      </Button>
    </form>
  )
}
