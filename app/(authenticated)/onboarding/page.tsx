import type { Metadata } from 'next'
import { OnboardingFlow } from './onboarding-flow'

export const metadata: Metadata = { title: 'Welcome to Ignite' }

export default function OnboardingPage() {
  return <OnboardingFlow />
}
