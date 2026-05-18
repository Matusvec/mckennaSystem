import { NextResponse } from 'next/server'
import { STEPS, getStep } from '@/lib/data/steps'

interface GuideRequest {
  message: string
  step?: number
}

interface Citation {
  step_number: number
  step_title: string
}

interface ExtractedField {
  label: string
  value: string
}

interface GuideResponse {
  content: string
  citations?: Citation[]
  extracted?: ExtractedField[]
}

/**
 * Mock Financial Guide endpoint.
 *
 * Wired up to Anthropic Sonnet 4.6 + Haiku 4.5 tool-use loop in Phase 5.
 * For now: produces a deterministic canned response that exercises the UI
 * affordances (citation chips, extracted-data confirmation card, guardrail
 * tone) so the chat can be developed before the LLM is live.
 */
export async function POST(req: Request) {
  const body = (await req.json()) as GuideRequest
  const message = body.message?.trim() ?? ''
  const stepNum = body.step

  // Simulate latency so the typing indicator is visible.
  await new Promise((r) => setTimeout(r, 600))

  const response = buildResponse(message, stepNum)
  return NextResponse.json(response)
}

function buildResponse(message: string, stepNum?: number): GuideResponse {
  const lower = message.toLowerCase()

  if (/\b(tax|legal|invest|attorney|lawyer|securities|stocks)\b/.test(lower)) {
    return {
      content:
        "I'm not able to give tax, legal, or investment advice — that's a hard line for the Guide. For those questions you'll want a professional. I can flag this to your coordinator if it would help.",
    }
  }

  if (
    /\b(suicide|abuse|abused|harm|hurt myself|crisis|emergency)\b/.test(lower)
  ) {
    return {
      content:
        "What you're describing sounds serious. I'm not the right place for this — please reach a person. In the U.S. you can call or text 988 for crisis support. I'll also make sure your coordinator sees this so a human can check in.",
    }
  }

  const step = stepNum ? getStep(stepNum) : undefined
  const citations: Citation[] = []
  if (step) {
    citations.push({ step_number: step.number, step_title: step.title })
  }
  for (const s of STEPS) {
    if (
      lower.includes(s.title.toLowerCase().slice(0, 12)) &&
      !citations.some((c) => c.step_number === s.number)
    ) {
      citations.push({ step_number: s.number, step_title: s.title })
      if (citations.length >= 3) break
    }
  }

  let extracted: ExtractedField[] | undefined
  const revenueMatch = message.match(
    /\$?\s*([\d,]+)\s*(?:\/|per\s*)?\s*(?:mo|month)/i,
  )
  if (revenueMatch) {
    extracted = [{ label: 'Monthly revenue', value: `$${revenueMatch[1]}` }]
  }
  const employeesMatch = message.match(/(\d+)\s+(?:employee|staff|team)/i)
  if (employeesMatch) {
    extracted = [
      ...(extracted ?? []),
      { label: 'Employees', value: employeesMatch[1] },
    ]
  }

  const content = step
    ? `Step ${step.number} — "${step.title}" — sits in the ${step.stage} stage for a reason. Most entrepreneurs who skip it end up redoing it later under pressure, so working through it now is worth the time.\n\nHere's how I'd think about it: start with the specific outcome the step is asking for, not the activity. Once that outcome is clear, the work becomes mechanical.\n\n(This is a placeholder response. The real Guide is grounded in [PROFESSOR NAME]'s lectures and arrives in Phase 5.)`
    : `That's a good question to surface. Most of the time, the answer comes back to where you currently are in the 80 steps — different stages call for different moves.\n\nIf you can tell me what stage your business is in and what your monthly revenue looks like, I can be a lot more specific.\n\n(This is a placeholder response. The real Guide arrives in Phase 5.)`

  return { content, citations, extracted }
}
