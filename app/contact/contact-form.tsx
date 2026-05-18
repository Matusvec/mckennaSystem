'use client'

import * as React from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { submitContact } from './actions'
import {
  INQUIRY_OPTIONS,
  CONTACT_ROUTING,
  type InquiryType,
} from '@/lib/data/contacts'

export function ContactForm() {
  const [pending, startTransition] = React.useTransition()
  const [inquiry, setInquiry] = React.useState<InquiryType | ''>('')
  const formRef = React.useRef<HTMLFormElement>(null)

  function action(formData: FormData) {
    startTransition(async () => {
      const result = await submitContact(formData)
      if (result.ok) {
        toast.success(
          "Thanks — we'll be in touch within 2 business days.",
        )
        formRef.current?.reset()
        setInquiry('')
      } else {
        toast.error(result.message ?? 'Something went wrong. Try again?')
      }
    })
  }

  const route = inquiry ? CONTACT_ROUTING[inquiry] : null

  return (
    <form ref={formRef} action={action} className="space-y-6">
      <div className="space-y-1.5">
        <Label htmlFor="inquiry">What&apos;s this about?</Label>
        <select
          id="inquiry"
          name="inquiry"
          required
          value={inquiry}
          onChange={(e) => setInquiry(e.target.value as InquiryType | '')}
          className="border-border bg-cream-50 text-ink focus-visible:outline-amber-500 hover:border-border-strong block h-10 w-full rounded-md border px-3 text-sm transition focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <option value="" disabled>
            Pick the closest fit
          </option>
          {INQUIRY_OPTIONS.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
        {route && (
          <p className="text-ink-muted text-xs">
            Routes to <span className="text-ink font-semibold">{route.name}</span>.
          </p>
        )}
      </div>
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
        <Label htmlFor="city">City &amp; country (optional)</Label>
        <Input
          id="city"
          name="city"
          placeholder="So we know who&apos;s reaching out from where"
          autoComplete="address-level2"
        />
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
