'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import { AnimatePresence, motion } from 'motion/react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Sparkles, MessageCircle } from '@/components/ui/icons'
import { cn } from '@/lib/utils'
import { STAGES } from '@/lib/data/steps'

/**
 * Conversational onboarding flow — Phase 4 SC1.
 *
 * Chat-style cadence (not a 30-field form). One question at a time, with the
 * Guide acknowledging each answer before asking the next. Final destination
 * is /dashboard with the participant's stage + starting step pre-filled.
 */

type BusinessStage = 'idea' | 'planning' | 'launched' | 'scaling'

interface OnboardingData {
  name: string
  business_name: string
  stage: BusinessStage | ''
  industry: string
  revenue_range: string
  employees: string
  biggest_thing: string
  ai_consent: boolean | null
}

const INITIAL: OnboardingData = {
  name: '',
  business_name: '',
  stage: '',
  industry: '',
  revenue_range: '',
  employees: '',
  biggest_thing: '',
  ai_consent: null,
}

interface Turn {
  prompt: (d: OnboardingData) => string
  field: keyof OnboardingData
  kind:
    | 'text'
    | 'business_name'
    | 'stage'
    | 'industry'
    | 'revenue'
    | 'employees'
    | 'biggest_thing'
    | 'ai_consent'
  acknowledge: (d: OnboardingData) => string
}

const STAGE_LABEL: Record<BusinessStage, string> = {
  idea: "Just an idea",
  planning: "Planning — not yet selling",
  launched: "Launched — recently selling",
  scaling: "Scaling — operating for a year+",
}

const TURNS: Turn[] = [
  {
    prompt: () => "Welcome to Ignite. I'm your Financial Guide.\n\nLet's start simple — what should I call you?",
    field: 'name',
    kind: 'text',
    acknowledge: (d) => `Nice to meet you, ${d.name.split(' ')[0]}.`,
  },
  {
    prompt: () => "What's the business called? (If you don't have a name yet, just call it what you're calling it for now.)",
    field: 'business_name',
    kind: 'business_name',
    acknowledge: (d) => `"${d.business_name}" — got it.`,
  },
  {
    prompt: () => "Where is the business right now?",
    field: 'stage',
    kind: 'stage',
    acknowledge: (d) =>
      d.stage
        ? `Okay — ${STAGE_LABEL[d.stage as BusinessStage].toLowerCase()}.`
        : '',
  },
  {
    prompt: () => "What industry, roughly?",
    field: 'industry',
    kind: 'industry',
    acknowledge: (d) => `Understood — ${d.industry.toLowerCase()}.`,
  },
  {
    prompt: () => "About how much revenue per month? Rough is fine.",
    field: 'revenue_range',
    kind: 'revenue',
    acknowledge: () => "Got it. We won't pin you to that number — it's a starting point.",
  },
  {
    prompt: () => "How many people are working on this with you, including yourself?",
    field: 'employees',
    kind: 'employees',
    acknowledge: () => "Noted.",
  },
  {
    prompt: () =>
      "Last one. What's the single biggest thing you're working on this month?",
    field: 'biggest_thing',
    kind: 'biggest_thing',
    acknowledge: () =>
      "That's exactly the kind of specific I needed. I'll keep it in mind.",
  },
  {
    prompt: () =>
      "One quick consent question. Can I save short summaries of our chats to your record?\n\nThat's how the Guide gets better at helping you. You can turn this off any time in Preferences. If you say no, conversations stay ephemeral.",
    field: 'ai_consent',
    kind: 'ai_consent',
    acknowledge: (d) =>
      d.ai_consent
        ? "Great — thank you. Let's go."
        : "All good — chats will stay ephemeral. You can change your mind any time.",
  },
]

interface Message {
  id: string
  role: 'assistant' | 'user'
  content: string
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: 'turn-0-prompt',
    role: 'assistant',
    content: TURNS[0].prompt(INITIAL),
  },
]

export function OnboardingFlow() {
  const router = useRouter()
  const [data, setData] = React.useState<OnboardingData>(INITIAL)
  const [turnIndex, setTurnIndex] = React.useState(0)
  const [messages, setMessages] = React.useState<Message[]>(INITIAL_MESSAGES)
  const [pendingInput, setPendingInput] = React.useState('')
  const [finishing, setFinishing] = React.useState(false)
  const scrollRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [messages])

  function advance(answer: string, displayText?: string) {
    const turn = TURNS[turnIndex]
    const newData = { ...data, [turn.field]: answer } as OnboardingData
    if (turn.kind === 'ai_consent') {
      newData.ai_consent = answer === 'yes'
    }
    setData(newData)

    const userMsg: Message = {
      id: `turn-${turnIndex}-user`,
      role: 'user',
      content: displayText ?? answer,
    }
    const ack = turn.acknowledge(newData)
    const nextTurn = TURNS[turnIndex + 1]

    const updates: Message[] = [userMsg]
    if (ack) {
      updates.push({
        id: `turn-${turnIndex}-ack`,
        role: 'assistant',
        content: ack,
      })
    }
    if (nextTurn) {
      updates.push({
        id: `turn-${turnIndex + 1}-prompt`,
        role: 'assistant',
        content: nextTurn.prompt(newData),
      })
    }
    setMessages((m) => [...m, ...updates])
    setPendingInput('')

    if (nextTurn) {
      setTurnIndex((i) => i + 1)
    } else {
      // Last turn — finish.
      setFinishing(true)
      setTimeout(() => {
        // Real persistence wires up in Phase 4. For now, kick to /dashboard.
        router.push('/dashboard')
      }, 1400)
    }
  }

  const turn = TURNS[turnIndex]
  const complete = turnIndex >= TURNS.length

  return (
    <div className="bg-cream-100 mx-auto flex h-[calc(100svh-3.5rem)] max-w-2xl flex-col">
      <header className="border-border border-b px-4 py-4 sm:px-6">
        <div className="flex items-center gap-2">
          <Sparkles className="text-amber-700 size-5" />
          <p className="font-display text-navy-900 text-lg font-bold">
            Welcome to Ignite
          </p>
        </div>
        <p className="text-ink-muted mt-1 text-xs">
          A short conversation — about three minutes. No forms.
        </p>
        <div className="bg-cream-300 mt-3 h-1 overflow-hidden rounded-full">
          <motion.div
            className="bg-amber-500 h-full"
            animate={{
              width: `${Math.min(100, (turnIndex / TURNS.length) * 100)}%`,
            }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        </div>
      </header>

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
        <ol className="space-y-4">
          <AnimatePresence initial={false}>
            {messages.map((m) => (
              <motion.li
                key={m.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className={cn(
                  'flex',
                  m.role === 'user' ? 'justify-end' : 'justify-start',
                )}
              >
                {m.role === 'user' ? (
                  <div className="bg-navy-900 text-cream-50 max-w-[80%] rounded-2xl rounded-br-md px-4 py-2.5 text-sm leading-relaxed">
                    {m.content}
                  </div>
                ) : (
                  <div className="bg-cream-50 border-border max-w-[90%] rounded-2xl rounded-bl-md border px-4 py-3 shadow-warm-sm">
                    <div className="text-ink-muted flex items-center gap-2 text-xs font-semibold uppercase tracking-wide">
                      <MessageCircle className="text-amber-700 size-3" />
                      Guide
                    </div>
                    <div className="text-ink mt-1.5 space-y-2 text-sm leading-relaxed">
                      {m.content.split('\n\n').map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </div>
                  </div>
                )}
              </motion.li>
            ))}
          </AnimatePresence>
        </ol>
        {finishing && (
          <p className="text-amber-700 mt-6 text-center text-sm">
            Setting up your dashboard…
          </p>
        )}
      </div>

      {!complete && !finishing && (
        <footer className="border-border bg-cream-50 border-t p-4 sm:p-5">
          <TurnInput
            turn={turn}
            value={pendingInput}
            onChange={setPendingInput}
            onSubmit={(answer, display) => advance(answer, display)}
          />
        </footer>
      )}
    </div>
  )
}

interface TurnInputProps {
  turn: Turn
  value: string
  onChange: (v: string) => void
  onSubmit: (answer: string, displayText?: string) => void
}

const INDUSTRIES = [
  'Food & beverage',
  'Retail',
  'Services',
  'Manufacturing',
  'Technology',
  'Arts & creative',
  'Other',
]

const REVENUE_RANGES = [
  { value: 'none', label: 'No revenue yet' },
  { value: 'lt_1k', label: '< $1,000/mo' },
  { value: '1k_5k', label: '$1,000–$5,000/mo' },
  { value: '5k_25k', label: '$5,000–$25,000/mo' },
  { value: '25k_plus', label: '$25,000+/mo' },
]

function TurnInput({ turn, value, onChange, onSubmit }: TurnInputProps) {
  if (turn.kind === 'text' || turn.kind === 'business_name') {
    return (
      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (value.trim()) onSubmit(value.trim())
        }}
        className="flex gap-2"
      >
        <Input
          autoFocus
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={turn.kind === 'text' ? 'Your name…' : 'Business name…'}
          required
        />
        <Button type="submit" disabled={!value.trim()}>
          Send
        </Button>
      </form>
    )
  }
  if (turn.kind === 'stage') {
    return (
      <div className="grid gap-2 sm:grid-cols-2">
        {(['idea', 'planning', 'launched', 'scaling'] as BusinessStage[]).map(
          (s) => (
            <button
              key={s}
              type="button"
              onClick={() => onSubmit(s, STAGE_LABEL[s])}
              className="border-border bg-cream-50 hover:border-border-strong hover:bg-cream-100 focus-visible:outline-amber-500 rounded-md border px-4 py-3 text-left text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              {STAGE_LABEL[s]}
            </button>
          ),
        )}
      </div>
    )
  }
  if (turn.kind === 'industry') {
    return (
      <div className="flex flex-wrap gap-2">
        {INDUSTRIES.map((i) => (
          <button
            key={i}
            type="button"
            onClick={() => onSubmit(i)}
            className="border-border bg-cream-50 hover:border-border-strong hover:bg-cream-100 focus-visible:outline-amber-500 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            {i}
          </button>
        ))}
      </div>
    )
  }
  if (turn.kind === 'revenue') {
    return (
      <div className="flex flex-wrap gap-2">
        {REVENUE_RANGES.map((r) => (
          <button
            key={r.value}
            type="button"
            onClick={() => onSubmit(r.value, r.label)}
            className="border-border bg-cream-50 hover:border-border-strong hover:bg-cream-100 focus-visible:outline-amber-500 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            {r.label}
          </button>
        ))}
      </div>
    )
  }
  if (turn.kind === 'employees') {
    return (
      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (value.trim()) onSubmit(value.trim())
        }}
        className="flex gap-2"
      >
        <Input
          autoFocus
          type="number"
          min={1}
          max={10000}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Number of people…"
          required
        />
        <Button type="submit" disabled={!value.trim()}>
          Send
        </Button>
      </form>
    )
  }
  if (turn.kind === 'biggest_thing') {
    return (
      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (value.trim().length >= 20) onSubmit(value.trim())
        }}
        className="space-y-2"
      >
        <textarea
          autoFocus
          rows={3}
          minLength={20}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Be specific. The more specific, the more useful the rest of the program is."
          className="border-border bg-cream-50 text-ink focus-visible:outline-amber-500 hover:border-border-strong block w-full rounded-md border px-3 py-2.5 text-sm leading-relaxed transition focus-visible:outline-2 focus-visible:outline-offset-2"
          required
        />
        <div className="flex items-center justify-between gap-3">
          <p className="text-ink-muted text-xs">
            {value.length}/2000 · 20+ characters needed
          </p>
          <Button type="submit" disabled={value.trim().length < 20}>
            Send
          </Button>
        </div>
      </form>
    )
  }
  // ai_consent
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button onClick={() => onSubmit('yes', 'Yes, save summaries')}>
        Yes, save summaries
      </Button>
      <Button
        onClick={() => onSubmit('no', 'No, keep chats ephemeral')}
        variant="outline"
      >
        No, keep them ephemeral
      </Button>
    </div>
  )
}

// Suppress unused-import warning — STAGES is referenced for type semantics in
// other onboarding flows. Phase 4 will use it to pick the entrypoint step.
void STAGES
