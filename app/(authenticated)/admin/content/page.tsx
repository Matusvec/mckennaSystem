import type { Metadata } from 'next'
import { ContentEditor } from './content-editor'

export const metadata: Metadata = { title: 'Step content · Admin' }

export default function ContentPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <header className="mb-6">
        <p
          className="text-ink-secondary mb-1 text-xs font-semibold uppercase"
          style={{
            letterSpacing: 'var(--tracking-eyebrow)',
            fontFamily: 'var(--font-sans)',
          }}
        >
          Admin · Content
        </p>
        <h1 className="font-display text-navy-900 text-3xl font-bold sm:text-4xl">
          Step content editor.
        </h1>
        <p className="text-ink-secondary mt-2 max-w-2xl text-sm leading-relaxed">
          Edit lecture text, attach worksheets, update video links. Edits are
          versioned and routed to [PROFESSOR NAME] for sign-off before they
          ship.
        </p>
      </header>
      <ContentEditor />
    </div>
  )
}
