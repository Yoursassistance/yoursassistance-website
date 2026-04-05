'use client'

import { useRef, useState } from 'react'
import { Camera, Instagram, Music2, MessageCircle } from 'lucide-react'
import { OnboardingState, BusinessHours } from '@/types'
import { BUSINESS_TYPE_BIO_PLACEHOLDERS } from '@/lib/prefilled-services'
import { slugify, DAY_NAMES, DAY_LABELS } from '@/lib/utils'

interface Props {
  state: OnboardingState
  onUpdate: <K extends keyof OnboardingState>(key: K, value: OnboardingState[K]) => void
  onNext: () => void
  onBack: () => void
}

export function Step4Details({ state, onUpdate, onNext, onBack }: Props) {
  const fileRef = useRef<HTMLInputElement>(null)
  const [slugEdited, setSlugEdited] = useState(false)

  function handlePhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    onUpdate('profilePhoto', file)
    onUpdate('profilePhotoUrl', URL.createObjectURL(file))
  }

  function handleNameChange(name: string) {
    onUpdate('businessName', name)
    if (!slugEdited) {
      onUpdate('slug', slugify(name))
    }
  }

  function handleHourChange(day: string, field: 'open' | 'from' | 'to', value: boolean | string) {
    const updated: BusinessHours = {
      ...state.hours,
      [day]: {
        ...(state.hours[day as keyof BusinessHours] as object || {}),
        [field]: value,
      },
    }
    onUpdate('hours', updated)
  }

  const canProceed = state.businessName.trim().length > 0 && state.slug.trim().length > 0

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-black mb-2">Brand & details</h1>
        <p className="text-neutral-500 text-sm">Add the finishing touches to your booking page.</p>
      </div>

      <div className="flex flex-col gap-6">
        {/* Photo upload */}
        <div>
          <label className="text-sm font-medium text-neutral-700 mb-2 block">Profile photo or logo</label>
          <div className="flex items-center gap-4">
            <div
              className="w-20 h-20 rounded-full bg-neutral-100 border-2 border-dashed border-neutral-300 flex items-center justify-center overflow-hidden cursor-pointer hover:border-black transition-colors flex-shrink-0"
              onClick={() => fileRef.current?.click()}
            >
              {state.profilePhotoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={state.profilePhotoUrl} alt="Preview" className="w-full h-full object-cover" />
              ) : (
                <Camera size={24} className="text-neutral-400" />
              )}
            </div>
            <div>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="text-sm font-medium text-black hover:underline"
              >
                Upload photo
              </button>
              <p className="text-xs text-neutral-400 mt-0.5">JPG, PNG or GIF · Max 5MB</p>
            </div>
            <input ref={fileRef} type="file" accept="image/*" onChange={handlePhoto} className="hidden" />
          </div>
        </div>

        {/* Business name */}
        <div>
          <label className="text-sm font-medium text-neutral-700 mb-1.5 block">Business name *</label>
          <input
            type="text"
            value={state.businessName}
            onChange={(e) => handleNameChange(e.target.value)}
            placeholder="e.g. Ava Monroe Hair Studio"
            className="w-full h-10 rounded-lg border border-neutral-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
          />
        </div>

        {/* URL slug */}
        <div>
          <label className="text-sm font-medium text-neutral-700 mb-1.5 block">Your GlowBook URL *</label>
          <div className="flex items-center h-10 rounded-lg border border-neutral-300 overflow-hidden focus-within:ring-2 focus-within:ring-black focus-within:border-transparent">
            <span className="px-3 text-sm text-neutral-400 bg-neutral-50 border-r border-neutral-300 h-full flex items-center whitespace-nowrap">
              glowbook.io/
            </span>
            <input
              type="text"
              value={state.slug}
              onChange={(e) => {
                setSlugEdited(true)
                onUpdate('slug', slugify(e.target.value))
              }}
              placeholder="your-name"
              className="flex-1 px-3 text-sm bg-white outline-none h-full"
            />
          </div>
        </div>

        {/* Bio */}
        <div>
          <label className="text-sm font-medium text-neutral-700 mb-1.5 block">Short bio</label>
          <textarea
            value={state.bio}
            onChange={(e) => onUpdate('bio', e.target.value.slice(0, 160))}
            placeholder={BUSINESS_TYPE_BIO_PLACEHOLDERS[state.businessType!]}
            rows={3}
            className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent resize-none"
          />
          <p className="text-xs text-neutral-400 mt-1 text-right">{state.bio.length}/160</p>
        </div>

        {/* Location */}
        <div>
          <label className="text-sm font-medium text-neutral-700 mb-1.5 block">Location</label>
          <input
            type="text"
            value={state.location}
            onChange={(e) => onUpdate('location', e.target.value)}
            placeholder="e.g. Shoreditch, London"
            className="w-full h-10 rounded-lg border border-neutral-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
          />
        </div>

        {/* Hours */}
        <div>
          <label className="text-sm font-medium text-neutral-700 mb-3 block">Operating hours</label>
          <div className="flex flex-col gap-2">
            {DAY_NAMES.map((day) => {
              const dayHours = state.hours[day as keyof BusinessHours] as { open: boolean; from: string; to: string } | undefined
              const isOpen = dayHours?.open ?? false
              return (
                <div key={day} className="flex items-center gap-3">
                  <div className="w-10 text-xs font-medium text-neutral-600">{DAY_LABELS[day]}</div>
                  <button
                    type="button"
                    onClick={() => handleHourChange(day, 'open', !isOpen)}
                    className={`w-10 h-5 rounded-full transition-colors flex-shrink-0 relative ${isOpen ? 'bg-black' : 'bg-neutral-200'}`}
                    aria-label={isOpen ? 'Open' : 'Closed'}
                  >
                    <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all ${isOpen ? 'left-5' : 'left-0.5'}`} />
                  </button>
                  {isOpen ? (
                    <div className="flex items-center gap-2 flex-1">
                      <input
                        type="time"
                        value={dayHours?.from || '09:00'}
                        onChange={(e) => handleHourChange(day, 'from', e.target.value)}
                        className="h-8 px-2 rounded-lg border border-neutral-300 text-xs flex-1 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                      />
                      <span className="text-xs text-neutral-400">–</span>
                      <input
                        type="time"
                        value={dayHours?.to || '18:00'}
                        onChange={(e) => handleHourChange(day, 'to', e.target.value)}
                        className="h-8 px-2 rounded-lg border border-neutral-300 text-xs flex-1 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                      />
                    </div>
                  ) : (
                    <span className="text-xs text-neutral-400">Closed</span>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Social links */}
        <div>
          <label className="text-sm font-medium text-neutral-700 mb-3 block">Social links (optional)</label>
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <Instagram size={18} className="text-neutral-400 flex-shrink-0" />
              <input
                type="text"
                value={state.socialInstagram}
                onChange={(e) => onUpdate('socialInstagram', e.target.value)}
                placeholder="@yourhandle"
                className="flex-1 h-10 rounded-lg border border-neutral-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              />
            </div>
            <div className="flex items-center gap-3">
              <Music2 size={18} className="text-neutral-400 flex-shrink-0" />
              <input
                type="text"
                value={state.socialTiktok}
                onChange={(e) => onUpdate('socialTiktok', e.target.value)}
                placeholder="@yourhandle"
                className="flex-1 h-10 rounded-lg border border-neutral-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              />
            </div>
            <div className="flex items-center gap-3">
              <MessageCircle size={18} className="text-neutral-400 flex-shrink-0" />
              <input
                type="text"
                value={state.socialWhatsapp}
                onChange={(e) => onUpdate('socialWhatsapp', e.target.value)}
                placeholder="+44 7700 000000"
                className="flex-1 h-10 rounded-lg border border-neutral-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Brand colour override */}
        <div>
          <label className="text-sm font-medium text-neutral-700 mb-1.5 block">
            Custom accent colour{' '}
            <span className="text-neutral-400 font-normal">(optional — overrides template colour)</span>
          </label>
          <div className="flex items-center gap-3">
            <input
              type="color"
              value={state.accentColorOverride || '#000000'}
              onChange={(e) => onUpdate('accentColorOverride', e.target.value)}
              className="w-10 h-10 rounded-lg border border-neutral-300 cursor-pointer p-0.5"
            />
            <input
              type="text"
              value={state.accentColorOverride}
              onChange={(e) => onUpdate('accentColorOverride', e.target.value)}
              placeholder="#000000"
              maxLength={7}
              className="w-28 h-10 rounded-lg border border-neutral-300 px-3 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
            />
            {state.accentColorOverride && (
              <button
                type="button"
                onClick={() => onUpdate('accentColorOverride', '')}
                className="text-xs text-neutral-400 hover:text-black"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="flex gap-3 mt-8">
        <button
          onClick={onBack}
          className="h-12 px-6 border border-neutral-300 rounded-xl text-sm font-medium text-neutral-700 hover:bg-neutral-50 transition-colors"
        >
          Back
        </button>
        <button
          onClick={onNext}
          disabled={!canProceed}
          className="flex-1 h-12 bg-black text-white font-semibold rounded-xl text-base hover:bg-neutral-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Preview my page →
        </button>
      </div>
    </div>
  )
}
