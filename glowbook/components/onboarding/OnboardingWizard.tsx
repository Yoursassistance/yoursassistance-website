'use client'

import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { OnboardingState, BusinessType, TemplateType, BusinessHours } from '@/types'
import { createClient } from '@/lib/supabase'
import { slugify } from '@/lib/utils'
import { Step1BusinessType } from './Step1BusinessType'
import { Step2Services } from './Step2Services'
import { Step3Template } from './Step3Template'
import { Step4Details } from './Step4Details'
import { Step5Preview } from './Step5Preview'

const TOTAL_STEPS = 5

const DEFAULT_HOURS: BusinessHours = {
  monday: { open: true, from: '09:00', to: '18:00' },
  tuesday: { open: true, from: '09:00', to: '18:00' },
  wednesday: { open: true, from: '09:00', to: '18:00' },
  thursday: { open: true, from: '09:00', to: '18:00' },
  friday: { open: true, from: '09:00', to: '18:00' },
  saturday: { open: true, from: '10:00', to: '16:00' },
  sunday: { open: false, from: '10:00', to: '16:00' },
}

const INITIAL_STATE: OnboardingState = {
  step: 1,
  businessType: null,
  services: [],
  template: null,
  profilePhoto: null,
  profilePhotoUrl: null,
  businessName: '',
  bio: '',
  location: '',
  hours: DEFAULT_HOURS,
  socialInstagram: '',
  socialTiktok: '',
  socialWhatsapp: '',
  accentColorOverride: '',
  slug: '',
}

export function OnboardingWizard() {
  const router = useRouter()
  const [state, setState] = useState<OnboardingState>(INITIAL_STATE)
  const [launching, setLaunching] = useState(false)

  const update = useCallback(<K extends keyof OnboardingState>(key: K, value: OnboardingState[K]) => {
    setState((prev) => ({ ...prev, [key]: value }))
  }, [])

  function goNext() {
    setState((prev) => ({ ...prev, step: Math.min(prev.step + 1, TOTAL_STEPS) }))
    window.scrollTo(0, 0)
  }

  function goBack() {
    setState((prev) => ({ ...prev, step: Math.max(prev.step - 1, 1) }))
    window.scrollTo(0, 0)
  }

  function goToStep(step: number) {
    setState((prev) => ({ ...prev, step }))
    window.scrollTo(0, 0)
  }

  async function handleLaunch() {
    setLaunching(true)
    try {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        toast.error('Please sign in first')
        router.push('/login')
        return
      }

      // Upload photo if provided
      let logoUrl: string | null = null
      if (state.profilePhoto) {
        const ext = state.profilePhoto.name.split('.').pop()
        const filePath = `${user.id}/${Date.now()}.${ext}`
        const { error: uploadError } = await supabase.storage
          .from('business-logos')
          .upload(filePath, state.profilePhoto)
        if (!uploadError) {
          const { data } = supabase.storage.from('business-logos').getPublicUrl(filePath)
          logoUrl = data.publicUrl
        }
      }

      // Create the business
      const slug = state.slug || slugify(state.businessName)
      const { data: business, error: bizError } = await supabase
        .from('businesses')
        .insert({
          owner_id: user.id,
          slug,
          name: state.businessName,
          bio: state.bio,
          location: state.location,
          business_type: state.businessType,
          template: state.template,
          accent_color_override: state.accentColorOverride || null,
          logo_url: logoUrl,
          hours: state.hours,
          social_instagram: state.socialInstagram || null,
          social_tiktok: state.socialTiktok || null,
          social_whatsapp: state.socialWhatsapp || null,
          is_published: true,
        })
        .select()
        .single()

      if (bizError) {
        if (bizError.code === '23505') {
          toast.error('That URL is already taken. Please choose a different one.')
        } else {
          toast.error('Something went wrong. Please try again.')
          console.error(bizError)
        }
        setLaunching(false)
        return
      }

      // Create services
      if (state.services.length > 0) {
        const servicesPayload = state.services.map((s, i) => ({
          business_id: business.id,
          name: s.name,
          price_cents: s.price_cents,
          currency: 'AUD',
          duration_minutes: s.duration_minutes,
          deposit_cents: s.deposit_cents,
          sort_order: i,
          is_visible: true,
        }))
        await supabase.from('services').insert(servicesPayload)
      }

      toast.success('Your page is live! 🎉')
      router.push('/dashboard')
    } catch (err) {
      console.error(err)
      toast.error('Something went wrong. Please try again.')
      setLaunching(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Progress bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-neutral-500">Step {state.step} of {TOTAL_STEPS}</span>
          <span className="text-xs text-neutral-400">
            {state.step === 1 && 'Business type'}
            {state.step === 2 && 'Your services'}
            {state.step === 3 && 'Choose a template'}
            {state.step === 4 && 'Brand & details'}
            {state.step === 5 && 'Preview & launch'}
          </span>
        </div>
        <div className="h-1.5 bg-neutral-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-black rounded-full transition-all duration-500"
            style={{ width: `${(state.step / TOTAL_STEPS) * 100}%` }}
          />
        </div>
      </div>

      {state.step === 1 && (
        <Step1BusinessType
          selected={state.businessType}
          onSelect={(type: BusinessType) => update('businessType', type)}
          onNext={goNext}
        />
      )}
      {state.step === 2 && (
        <Step2Services
          businessType={state.businessType!}
          services={state.services}
          onUpdate={(services) => update('services', services)}
          onNext={goNext}
          onBack={goBack}
        />
      )}
      {state.step === 3 && (
        <Step3Template
          selected={state.template}
          businessType={state.businessType!}
          onSelect={(t: TemplateType) => update('template', t)}
          onNext={goNext}
          onBack={goBack}
        />
      )}
      {state.step === 4 && (
        <Step4Details
          state={state}
          onUpdate={update}
          onNext={goNext}
          onBack={goBack}
        />
      )}
      {state.step === 5 && (
        <Step5Preview
          state={state}
          onEdit={goToStep}
          onLaunch={handleLaunch}
          onBack={goBack}
          launching={launching}
        />
      )}
    </div>
  )
}
