import type { Metadata } from 'next'
import { PreferencesForm } from './preferences-form'

export const metadata: Metadata = { title: 'Preferences' }

export default function PreferencesPage() {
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
          Settings
        </p>
        <h1 className="font-display text-navy-900 text-3xl font-bold">
          Preferences.
        </h1>
        <p className="text-ink-secondary mt-2 text-sm leading-relaxed">
          Tune how often you hear from Ignite and what you see on the
          dashboard.
        </p>
        <div
          aria-hidden="true"
          className="bg-amber-500 mt-4 h-[3px] w-12 rounded-full"
        />
      </header>
      <PreferencesForm />
    </div>
  )
}
