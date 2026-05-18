import type { Metadata } from 'next'
import { RagEval } from './rag-eval'

export const metadata: Metadata = { title: 'RAG verification · Admin' }

export default function RagEvalPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <header className="mb-6">
        <p
          className="text-ink-secondary mb-1 text-xs font-semibold uppercase"
          style={{
            letterSpacing: 'var(--tracking-eyebrow)',
            fontFamily: 'var(--font-sans)',
          }}
        >
          Admin · Eval
        </p>
        <h1 className="font-display text-navy-900 text-3xl font-bold">
          RAG verification.
        </h1>
        <p className="text-ink-secondary mt-2 max-w-2xl text-sm leading-relaxed">
          Query the curriculum retrieval index. Verify quality on
          representative entrepreneur questions before turning the Guide loose
          on a cohort. Approve a query to mark it as a passing reference.
        </p>
      </header>
      <RagEval />
    </div>
  )
}
