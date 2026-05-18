'use client'

import * as React from 'react'
import Link from 'next/link'
import type { Route } from 'next'
import { AnimatePresence, motion } from 'motion/react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  MessageCircle,
  Sparkles,
  BookOpen,
  ArrowRight,
} from '@/components/ui/icons'
import { cn } from '@/lib/utils'

interface Citation {
  step_number: number
  step_title: string
}

interface ExtractedField {
  label: string
  value: string
}

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  citations?: Citation[]
  extracted?: ExtractedField[]
  pending?: boolean
}

interface GuideChatProps {
  initialStep?: { number: number; title: string }
  seedPrompt?: string
}

const STARTER_PROMPTS = [
  "I'm not sure which step to work on this week.",
  'What does sustainable revenue actually look like for my business?',
  "I'm stuck on pricing. Help me think it through.",
  'What should I expect in the next stage of the program?',
]

export function GuideChat({ initialStep, seedPrompt }: GuideChatProps) {
  const [messages, setMessages] = React.useState<Message[]>([])
  const [input, setInput] = React.useState(seedPrompt ?? '')
  const [sending, setSending] = React.useState(false)
  const inputRef = React.useRef<HTMLTextAreaElement>(null)
  const scrollRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (seedPrompt) inputRef.current?.focus()
  }, [seedPrompt])

  React.useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [messages])

  async function send(text: string) {
    const trimmed = text.trim()
    if (!trimmed || sending) return
    const userMsg: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: trimmed,
    }
    const assistantId = crypto.randomUUID()
    setMessages((m) => [
      ...m,
      userMsg,
      { id: assistantId, role: 'assistant', content: '', pending: true },
    ])
    setInput('')
    setSending(true)
    try {
      const res = await fetch('/api/guide', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          step: initialStep?.number,
        }),
      })
      const data = (await res.json()) as {
        content: string
        citations?: Citation[]
        extracted?: ExtractedField[]
      }
      setMessages((m) =>
        m.map((msg) =>
          msg.id === assistantId
            ? {
                ...msg,
                content: data.content,
                citations: data.citations,
                extracted: data.extracted,
                pending: false,
              }
            : msg,
        ),
      )
    } catch {
      setMessages((m) =>
        m.map((msg) =>
          msg.id === assistantId
            ? {
                ...msg,
                content:
                  "I couldn't reach the Guide just now. Try again in a moment — and if it keeps happening, let your coordinator know.",
                pending: false,
              }
            : msg,
        ),
      )
    } finally {
      setSending(false)
    }
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    void send(input)
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      void send(input)
    }
  }

  const empty = messages.length === 0

  return (
    <div className="mx-auto flex h-[calc(100svh-3.5rem)] max-w-3xl flex-col">
      <header className="border-border border-b px-4 py-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <MessageCircle className="text-amber-700 size-5" />
            <p className="font-display text-navy-900 text-xl font-bold">
              Financial Guide
            </p>
            <Badge variant="muted" className="text-xs">
              Sonnet 4.6 · grounded
            </Badge>
          </div>
          {initialStep && (
            <Badge variant="amber" className="text-xs">
              About Step {initialStep.number}
            </Badge>
          )}
        </div>
        <p className="text-ink-muted mt-2 text-xs leading-relaxed">
          Not tax, legal, or investment advice. The Guide answers from{' '}
          [PROFESSOR NAME]&apos;s lectures and your progress.
        </p>
      </header>

      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-4 py-6 sm:px-6"
      >
        {empty ? (
          <Empty
            initialStep={initialStep}
            onPick={(p) => {
              setInput(p)
              inputRef.current?.focus()
            }}
          />
        ) : (
          <ol className="space-y-5">
            <AnimatePresence initial={false}>
              {messages.map((m) => (
                <motion.li
                  key={m.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={cn(
                    'flex',
                    m.role === 'user' ? 'justify-end' : 'justify-start',
                  )}
                >
                  <Bubble message={m} />
                </motion.li>
              ))}
            </AnimatePresence>
          </ol>
        )}
      </div>

      <form
        onSubmit={onSubmit}
        className="border-border bg-cream-50 border-t p-3 sm:p-4"
      >
        <div className="bg-cream-100 border-border focus-within:border-amber-400 focus-within:ring-amber-200 flex items-end gap-2 rounded-lg border p-2 transition focus-within:ring-2">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            rows={1}
            disabled={sending}
            placeholder={
              initialStep
                ? `Ask the Guide about Step ${initialStep.number}…`
                : "Ask the Guide anything about your business…"
            }
            className="text-ink placeholder:text-ink-muted block max-h-40 min-h-[2.5rem] w-full resize-none bg-transparent px-2 py-2 text-sm leading-relaxed focus:outline-none disabled:opacity-50"
          />
          <Button
            type="submit"
            size="sm"
            disabled={!input.trim() || sending}
            className="shrink-0"
          >
            {sending ? '…' : 'Ask'}
          </Button>
        </div>
        <p className="text-ink-muted mt-2 px-1 text-xs">
          Press <kbd className="bg-cream-200 rounded px-1">Enter</kbd> to send,
          <kbd className="bg-cream-200 mx-1 rounded px-1">Shift</kbd>+
          <kbd className="bg-cream-200 rounded px-1">Enter</kbd> for a new line.
        </p>
      </form>
    </div>
  )
}

function Empty({
  initialStep,
  onPick,
}: {
  initialStep?: { number: number; title: string }
  onPick: (p: string) => void
}) {
  const prompts = initialStep
    ? [
        `What's the point of Step ${initialStep.number}?`,
        `Walk me through Step ${initialStep.number} like I've never done it before.`,
        `What's a common way to get stuck on Step ${initialStep.number}?`,
        'Why does this step come where it does in the curriculum?',
      ]
    : STARTER_PROMPTS

  return (
    <div className="mx-auto max-w-md text-center">
      <Sparkles className="text-amber-700 mx-auto size-8" aria-hidden="true" />
      <p
        className="text-ink-secondary mt-4 text-xs font-semibold uppercase"
        style={{
          letterSpacing: 'var(--tracking-eyebrow)',
          fontFamily: 'var(--font-sans)',
        }}
      >
        How can I help today?
      </p>
      <h2 className="font-display text-navy-900 mt-2 text-2xl font-bold">
        {initialStep
          ? `Let's talk about Step ${initialStep.number}.`
          : "Let's talk through your business."}
      </h2>
      <p className="text-ink-secondary mt-3 text-sm leading-relaxed">
        I&apos;ll keep answers short and grounded in the curriculum. If I&apos;m
        not sure, I&apos;ll say so and route you to a coordinator.
      </p>
      <div className="mt-8 space-y-2">
        {prompts.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => onPick(p)}
            className="bg-cream-50 border-border hover:border-border-strong focus-visible:outline-amber-500 block w-full rounded-md border px-4 py-3 text-left text-sm transition focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <span className="text-amber-700 mr-2">›</span>
            <span className="text-ink">{p}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

function Bubble({ message }: { message: Message }) {
  const isUser = message.role === 'user'
  if (isUser) {
    return (
      <div className="bg-navy-900 text-cream-50 max-w-[85%] rounded-2xl rounded-br-md px-4 py-3 text-sm leading-relaxed">
        {message.content}
      </div>
    )
  }
  return (
    <div className="bg-cream-50 border-border max-w-[90%] rounded-2xl rounded-bl-md border px-4 py-3 shadow-warm-sm">
      <div className="flex items-center gap-2">
        <MessageCircle className="text-amber-700 size-3.5" />
        <p className="text-ink-muted text-xs font-semibold uppercase tracking-wide">
          Guide
        </p>
      </div>
      <div className="text-ink mt-2 text-sm leading-relaxed">
        {message.pending ? (
          <span className="text-ink-muted italic">
            <Dots />
          </span>
        ) : (
          message.content.split('\n\n').map((p, i) => (
            <p key={i} className={i > 0 ? 'mt-3' : undefined}>
              {p}
            </p>
          ))
        )}
      </div>
      {message.extracted && message.extracted.length > 0 && (
        <Extracted fields={message.extracted} />
      )}
      {message.citations && message.citations.length > 0 && (
        <Citations items={message.citations} />
      )}
    </div>
  )
}

function Extracted({ fields }: { fields: ExtractedField[] }) {
  return (
    <div className="bg-amber-50 border-amber-200 mt-3 rounded-md border p-3">
      <p className="text-amber-800 mb-2 text-xs font-semibold uppercase tracking-wide">
        I noticed:
      </p>
      <ul className="space-y-1 text-sm">
        {fields.map((f) => (
          <li key={f.label} className="text-ink">
            <span className="text-ink-secondary">{f.label}:</span>{' '}
            <span className="font-semibold">{f.value}</span>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <Button size="sm">Confirm</Button>
        <Button size="sm" variant="ghost">
          Adjust
        </Button>
      </div>
      <p className="text-ink-muted mt-2 text-xs">
        Nothing is saved until you confirm.
      </p>
    </div>
  )
}

function Citations({ items }: { items: Citation[] }) {
  return (
    <div className="border-border mt-3 flex flex-wrap items-center gap-2 border-t pt-3">
      <BookOpen className="text-ink-muted size-3.5" aria-hidden="true" />
      <span className="text-ink-muted text-xs">From:</span>
      {items.map((c) => (
        <Link
          key={c.step_number}
          href={`/steps/${c.step_number}` as Route}
          className="bg-cream-100 hover:bg-cream-200 text-navy-900 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold transition"
        >
          Step {c.step_number}
          <ArrowRight className="size-3" />
        </Link>
      ))}
    </div>
  )
}

function Dots() {
  return (
    <span className="inline-flex items-baseline gap-0.5">
      <motion.span
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        ·
      </motion.span>
      <motion.span
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{
          duration: 1.2,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.2,
        }}
      >
        ·
      </motion.span>
      <motion.span
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{
          duration: 1.2,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.4,
        }}
      >
        ·
      </motion.span>
    </span>
  )
}
