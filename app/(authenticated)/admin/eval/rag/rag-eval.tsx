'use client'

import * as React from 'react'
import { toast } from 'sonner'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Sparkles } from '@/components/ui/icons'
import { STEPS } from '@/lib/data/steps'
import { cn } from '@/lib/utils'

interface Result {
  step_number: number
  step_title: string
  similarity: number
  excerpt: string
}

const SEED_QUERIES = [
  "I don't know how to price my product.",
  "I'm three months in and I haven't paid myself yet.",
  "When should I hire my first employee?",
  "How do I know if my business is actually profitable?",
  "I'm running out of cash. What do I do?",
]

export function RagEval() {
  const [query, setQuery] = React.useState('')
  const [results, setResults] = React.useState<Result[] | null>(null)
  const [searching, setSearching] = React.useState(false)
  const [approvedCount, setApprovedCount] = React.useState(0)

  async function runQuery(q: string) {
    if (!q.trim()) return
    setQuery(q)
    setSearching(true)
    setResults(null)
    // Mock retrieval — replaced with pgvector HNSW search after Phase 3 ingests
    // the professor's content into document_chunks.
    await new Promise((r) => setTimeout(r, 400))
    const mocked = mockSearch(q)
    setResults(mocked)
    setSearching(false)
  }

  function approve() {
    setApprovedCount((c) => c + 1)
    toast.success('Query approved — added to the reference passing set.')
  }

  return (
    <>
      <Card className="mb-6">
        <CardContent className="p-5 space-y-4">
          <div>
            <label
              htmlFor="rag-query"
              className="text-ink mb-1.5 block text-sm font-semibold"
            >
              Test query
            </label>
            <textarea
              id="rag-query"
              rows={3}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type an entrepreneur question to retrieve from the curriculum…"
              className="border-border bg-cream-50 text-ink focus-visible:outline-amber-500 hover:border-border-strong block w-full rounded-md border px-3 py-2.5 text-sm leading-relaxed transition focus-visible:outline-2 focus-visible:outline-offset-2"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-ink-muted text-xs">
              Approved this session:{' '}
              <span className="text-ink font-semibold">{approvedCount}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  setQuery('')
                  setResults(null)
                }}
                disabled={!query}
              >
                Clear
              </Button>
              <Button
                type="button"
                onClick={() => void runQuery(query)}
                disabled={!query.trim() || searching}
              >
                {searching ? 'Retrieving…' : 'Retrieve'}
              </Button>
            </div>
          </div>
          <details className="text-sm">
            <summary className="text-amber-700 cursor-pointer font-semibold">
              Try a seed query…
            </summary>
            <ul className="mt-3 space-y-1.5">
              {SEED_QUERIES.map((q) => (
                <li key={q}>
                  <button
                    type="button"
                    onClick={() => void runQuery(q)}
                    className="text-ink-secondary hover:text-ink hover:underline"
                  >
                    “{q}”
                  </button>
                </li>
              ))}
            </ul>
          </details>
        </CardContent>
      </Card>

      {results && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-ink-secondary text-sm">
              <span className="text-ink font-semibold">
                {results.length} chunks
              </span>{' '}
              ranked by cosine similarity (mocked — pgvector HNSW search
              replaces this after Phase 3 ingests the corpus).
            </p>
            <Button type="button" variant="outline" size="sm" onClick={approve}>
              Approve this query
            </Button>
          </div>
          <ol className="space-y-3">
            {results.map((r, i) => (
              <li key={`${r.step_number}-${i}`}>
                <ResultCard rank={i + 1} result={r} />
              </li>
            ))}
          </ol>
        </div>
      )}

      {!results && !searching && (
        <Card className="bg-cream-50">
          <CardContent className="text-ink-muted p-8 text-center text-sm">
            <Sparkles className="text-amber-700 mx-auto mb-3 size-6" />
            Enter a query above to retrieve candidate chunks. The Phase 3
            content digestion pipeline replaces this mock with the real
            embedded corpus.
          </CardContent>
        </Card>
      )}
    </>
  )
}

function ResultCard({ rank, result }: { rank: number; result: Result }) {
  const ok = result.similarity >= 0.7
  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              className="font-display text-ink-muted tabular-nums text-2xl font-bold"
              aria-hidden="true"
            >
              #{rank}
            </span>
            <div>
              <p className="text-navy-900 text-sm font-semibold">
                Step {result.step_number}: {result.step_title}
              </p>
              <p className="text-ink-muted text-xs">document_chunks (mock)</p>
            </div>
          </div>
          <Badge variant={ok ? 'success' : 'muted'} className="text-xs">
            similarity {result.similarity.toFixed(3)}
          </Badge>
        </div>
        <p
          className={cn(
            'text-ink-secondary mt-4 text-sm italic leading-relaxed',
          )}
        >
          “{result.excerpt}”
        </p>
      </CardContent>
    </Card>
  )
}

function mockSearch(query: string): Result[] {
  const lower = query.toLowerCase()
  const ranked = STEPS.map((s) => {
    let score = 0.4 + Math.random() * 0.2
    const t = s.title.toLowerCase()
    for (const word of lower.split(/\s+/)) {
      if (word.length > 3 && t.includes(word)) score += 0.15
    }
    return {
      step_number: s.number,
      step_title: s.title,
      similarity: Math.min(0.99, score),
      excerpt: `[Lecture excerpt for Step ${s.number}. Real text arrives in Phase 3 when [PROFESSOR NAME]'s curriculum is chunked into document_chunks.]`,
    }
  })
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, 5)
  return ranked
}
