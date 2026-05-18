import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { MilestoneCelebration } from './celebration'
import { getStep, MILESTONES, STAGES } from '@/lib/data/steps'

interface Params {
  params: Promise<{ step: string }>
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { step } = await params
  const num = Number.parseInt(step, 10)
  const s = getStep(num)
  if (!s || !s.isMilestone) return { title: 'Milestone' }
  return { title: `Milestone reached: Step ${s.number}` }
}

export default async function MilestonePage({ params }: Params) {
  const { step } = await params
  const num = Number.parseInt(step, 10)
  const s = getStep(num)
  if (!s || !s.isMilestone) notFound()

  return (
    <MilestoneCelebration
      number={s.number}
      title={s.title}
      stageLabel={STAGES[s.stage].label}
    />
  )
}

export function generateStaticParams() {
  return MILESTONES.map((n) => ({ step: n.toString() }))
}
