import type { Metadata } from 'next'
import { GuideChat } from './guide-chat'
import { getStep } from '@/lib/data/steps'

export const metadata: Metadata = { title: 'Financial Guide' }

interface PageProps {
  searchParams: Promise<{ step?: string; prompt?: string }>
}

export default async function GuidePage({ searchParams }: PageProps) {
  const sp = await searchParams
  const stepNum = sp.step ? Number.parseInt(sp.step, 10) : undefined
  const step = stepNum ? getStep(stepNum) : undefined
  const seedPrompt = sp.prompt
    ? decodeURIComponent(sp.prompt).slice(0, 500)
    : undefined

  return (
    <GuideChat
      initialStep={
        step ? { number: step.number, title: step.title } : undefined
      }
      seedPrompt={seedPrompt}
    />
  )
}
