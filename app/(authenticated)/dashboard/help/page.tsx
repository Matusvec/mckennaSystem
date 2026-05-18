import type { Metadata } from 'next'
import { HelpRequestForm } from './help-form'

export const metadata: Metadata = { title: 'Request help' }

export default function HelpRequestPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-10">
      <header className="mb-8">
        <p
          className="text-ink-secondary mb-1 text-xs font-semibold uppercase"
          style={{
            letterSpacing: 'var(--tracking-eyebrow)',
            fontFamily: 'var(--font-sans)',
          }}
        >
          Mentor matching
        </p>
        <h1 className="font-display text-navy-900 text-3xl font-bold">
          Request help.
        </h1>
        <p className="text-ink-secondary mt-2 text-sm leading-relaxed">
          Tell your coordinator what you&apos;re stuck on. They&apos;ll match
          you with a mentor whose experience fits — usually within two
          business days.
        </p>
        <div
          aria-hidden="true"
          className="bg-amber-500 mt-4 h-[3px] w-12 rounded-full"
        />
      </header>
      <HelpRequestForm />
    </div>
  )
}
