import { OnboardingWizard } from '@/components/onboarding/OnboardingWizard'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Set up your GlowBook page',
}

export default function OnboardingPage() {
  return <OnboardingWizard />
}
