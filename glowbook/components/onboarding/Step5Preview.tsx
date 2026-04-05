'use client'

import { Pencil } from 'lucide-react'
import { OnboardingState } from '@/types'
import { getTemplateTokens } from '@/lib/templates'
import { formatCurrency, formatDuration } from '@/lib/utils'
import { MiniSitePreview } from '@/components/templates/MiniSitePreview'

interface Props {
  state: OnboardingState
  onEdit: (step: number) => void
  onLaunch: () => void
  onBack: () => void
  launching: boolean
}

export function Step5Preview({ state, onEdit, onLaunch, onBack, launching }: Props) {
  const tokens = getTemplateTokens(state.template!, state.accentColorOverride || null)

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-black mb-2">Preview your page</h1>
        <p className="text-neutral-500 text-sm">
          This is exactly how clients will see your booking page. Hit launch when you&apos;re happy!
        </p>
      </div>

      {/* Edit shortcuts */}
      <div className="flex flex-wrap gap-2 mb-6">
        {[
          { step: 1, label: 'Business type' },
          { step: 2, label: 'Services' },
          { step: 3, label: 'Template' },
          { step: 4, label: 'Details' },
        ].map(({ step, label }) => (
          <button
            key={step}
            onClick={() => onEdit(step)}
            className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full border border-neutral-300 hover:border-black hover:bg-neutral-50 transition-colors"
          >
            <Pencil size={11} /> Edit {label}
          </button>
        ))}
      </div>

      {/* Preview in phone frame */}
      <div className="flex justify-center mb-8">
        <div className="w-[360px] max-h-[600px] overflow-y-auto rounded-3xl border-4 border-neutral-800 shadow-2xl">
          <MiniSitePreview
            business={{
              name: state.businessName,
              bio: state.bio,
              location: state.location,
              logoUrl: state.profilePhotoUrl,
              hours: state.hours,
              socialInstagram: state.socialInstagram,
              socialTiktok: state.socialTiktok,
              socialWhatsapp: state.socialWhatsapp,
              template: state.template!,
              accentColorOverride: state.accentColorOverride || null,
            }}
            services={state.services.map((s, i) => ({
              id: s.id,
              name: s.name,
              price_cents: s.price_cents,
              currency: 'AUD',
              duration_minutes: s.duration_minutes,
              deposit_cents: s.deposit_cents,
              sort_order: i,
              is_visible: true,
              business_id: '',
              created_at: '',
            }))}
            reviews={[]}
          />
        </div>
      </div>

      {/* URL */}
      <div className="bg-neutral-50 rounded-xl p-4 mb-6 text-center">
        <p className="text-xs text-neutral-500 mb-1">Your booking page URL will be</p>
        <p className="text-sm font-semibold text-black">glowbook.io/{state.slug}</p>
      </div>

      {/* Summary */}
      <div className="bg-white border border-neutral-200 rounded-xl p-4 mb-6">
        <h3 className="text-sm font-semibold text-black mb-3">Summary</h3>
        <div className="flex flex-col gap-2 text-sm">
          <div className="flex justify-between">
            <span className="text-neutral-500">Template</span>
            <span className="font-medium capitalize">{state.template?.replace('_', ' ')}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-500">Services</span>
            <span className="font-medium">{state.services.length}</span>
          </div>
          {state.location && (
            <div className="flex justify-between">
              <span className="text-neutral-500">Location</span>
              <span className="font-medium">{state.location}</span>
            </div>
          )}
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={onBack}
          disabled={launching}
          className="h-12 px-6 border border-neutral-300 rounded-xl text-sm font-medium text-neutral-700 hover:bg-neutral-50 transition-colors disabled:opacity-40"
        >
          Back
        </button>
        <button
          onClick={onLaunch}
          disabled={launching}
          className="flex-1 h-12 bg-black text-white font-semibold rounded-xl text-base hover:bg-neutral-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {launching ? 'Launching...' : '🚀 Launch my page'}
        </button>
      </div>
    </div>
  )
}
