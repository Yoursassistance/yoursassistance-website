'use client'

import { useState, useRef } from 'react'
import { Camera, Instagram, Music2, MessageCircle } from 'lucide-react'
import { Business, Service, TemplateType, BusinessHours } from '@/types'
import { TEMPLATES, TEMPLATE_ORDER, getTemplateTokens } from '@/lib/templates'
import { MiniSitePreview } from '@/components/templates/MiniSitePreview'
import { slugify, DAY_NAMES, DAY_LABELS } from '@/lib/utils'
import { BUSINESS_TYPE_BIO_PLACEHOLDERS } from '@/lib/prefilled-services'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

interface Props {
  business: Business
  services: Service[]
}

export function EditorClient({ business: initialBusiness, services }: Props) {
  const [business, setBusiness] = useState(initialBusiness)
  const [saving, setSaving] = useState(false)
  const [photoFile, setPhotoFile] = useState<File | null>(null)
  const [photoPreview, setPhotoPreview] = useState<string | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  function update<K extends keyof Business>(key: K, value: Business[K]) {
    setBusiness((prev) => ({ ...prev, [key]: value }))
  }

  function handlePhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setPhotoFile(file)
    setPhotoPreview(URL.createObjectURL(file))
  }

  function handleHourChange(day: string, field: 'open' | 'from' | 'to', value: boolean | string) {
    const updated: BusinessHours = {
      ...business.hours,
      [day]: {
        ...(business.hours[day as keyof BusinessHours] as object || {}),
        [field]: value,
      },
    }
    update('hours', updated)
  }

  async function handleSave() {
    setSaving(true)
    try {
      const res = await fetch(`/api/businesses/${business.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: business.name,
          bio: business.bio,
          location: business.location,
          template: business.template,
          accent_color_override: business.accent_color_override || null,
          hours: business.hours,
          social_instagram: business.social_instagram || null,
          social_tiktok: business.social_tiktok || null,
          social_whatsapp: business.social_whatsapp || null,
        }),
      })
      if (!res.ok) { toast.error('Failed to save changes'); return }
      toast.success('Changes saved!')
    } finally {
      setSaving(false)
    }
  }

  const tokens = getTemplateTokens(business.template, business.accent_color_override)
  const previewBiz = {
    name: business.name,
    bio: business.bio,
    location: business.location,
    logoUrl: photoPreview || business.logo_url,
    hours: business.hours,
    socialInstagram: business.social_instagram ?? '',
    socialTiktok: business.social_tiktok ?? '',
    socialWhatsapp: business.social_whatsapp ?? '',
    template: business.template,
    accentColorOverride: business.accent_color_override,
  }

  return (
    <div className="pb-20 sm:pb-0">
      <h1 className="text-2xl font-bold text-black mb-6">Edit your page</h1>
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Editor */}
        <div className="flex flex-col gap-6">
          {/* Template */}
          <div className="bg-white rounded-2xl border border-neutral-200 p-5">
            <h2 className="font-semibold text-black mb-4">Template</h2>
            <div className="grid grid-cols-2 gap-3">
              {TEMPLATE_ORDER.map((key) => {
                const t = TEMPLATES[key]
                return (
                  <button
                    key={key}
                    onClick={() => update('template', key as TemplateType)}
                    className={cn(
                      'rounded-xl p-3 border-2 text-left transition-all',
                      business.template === key ? 'border-black' : 'border-neutral-200 hover:border-neutral-400'
                    )}
                  >
                    <div className="w-full h-12 rounded-lg mb-2" style={{ backgroundColor: t.bg, border: `1px solid ${t.cardBorder}` }} />
                    <p className="text-xs font-semibold text-black">{t.name}</p>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Profile */}
          <div className="bg-white rounded-2xl border border-neutral-200 p-5">
            <h2 className="font-semibold text-black mb-4">Profile</h2>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <div
                  className="w-16 h-16 rounded-full bg-neutral-100 flex items-center justify-center overflow-hidden cursor-pointer hover:opacity-80 transition-opacity flex-shrink-0"
                  onClick={() => fileRef.current?.click()}
                >
                  {(photoPreview || business.logo_url) ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={photoPreview || business.logo_url!} alt="Logo" className="w-full h-full object-cover" />
                  ) : (
                    <Camera size={20} className="text-neutral-400" />
                  )}
                </div>
                <button type="button" onClick={() => fileRef.current?.click()} className="text-sm font-medium text-black hover:underline">
                  Change photo
                </button>
                <input ref={fileRef} type="file" accept="image/*" onChange={handlePhoto} className="hidden" />
              </div>
              <div>
                <label className="text-xs font-medium text-neutral-600 mb-1 block">Business name</label>
                <input
                  type="text"
                  value={business.name}
                  onChange={(e) => update('name', e.target.value)}
                  className="w-full h-10 rounded-lg border border-neutral-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-neutral-600 mb-1 block">Bio</label>
                <textarea
                  value={business.bio}
                  onChange={(e) => update('bio', e.target.value.slice(0, 160))}
                  placeholder={BUSINESS_TYPE_BIO_PLACEHOLDERS[business.business_type]}
                  rows={3}
                  className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black resize-none"
                />
                <p className="text-xs text-neutral-400 text-right mt-0.5">{business.bio?.length || 0}/160</p>
              </div>
              <div>
                <label className="text-xs font-medium text-neutral-600 mb-1 block">Location</label>
                <input
                  type="text"
                  value={business.location}
                  onChange={(e) => update('location', e.target.value)}
                  className="w-full h-10 rounded-lg border border-neutral-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
            </div>
          </div>

          {/* Accent colour */}
          <div className="bg-white rounded-2xl border border-neutral-200 p-5">
            <h2 className="font-semibold text-black mb-4">Custom accent colour</h2>
            <div className="flex items-center gap-3">
              <input type="color" value={business.accent_color_override || tokens.accent} onChange={(e) => update('accent_color_override', e.target.value)} className="w-10 h-10 rounded-lg border border-neutral-300 cursor-pointer p-0.5" />
              <input type="text" value={business.accent_color_override || ''} onChange={(e) => update('accent_color_override', e.target.value)} placeholder="#000000" maxLength={7} className="w-28 h-10 rounded-lg border border-neutral-300 px-3 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-black" />
              {business.accent_color_override && (
                <button type="button" onClick={() => update('accent_color_override', null)} className="text-xs text-neutral-400 hover:text-black">
                  Reset to template
                </button>
              )}
            </div>
          </div>

          {/* Social links */}
          <div className="bg-white rounded-2xl border border-neutral-200 p-5">
            <h2 className="font-semibold text-black mb-4">Social links</h2>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <Instagram size={16} className="text-neutral-400 flex-shrink-0" />
                <input type="text" value={business.social_instagram || ''} onChange={(e) => update('social_instagram', e.target.value || null)} placeholder="@yourhandle" className="flex-1 h-10 rounded-lg border border-neutral-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-black" />
              </div>
              <div className="flex items-center gap-3">
                <Music2 size={16} className="text-neutral-400 flex-shrink-0" />
                <input type="text" value={business.social_tiktok || ''} onChange={(e) => update('social_tiktok', e.target.value || null)} placeholder="@yourhandle" className="flex-1 h-10 rounded-lg border border-neutral-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-black" />
              </div>
              <div className="flex items-center gap-3">
                <MessageCircle size={16} className="text-neutral-400 flex-shrink-0" />
                <input type="text" value={business.social_whatsapp || ''} onChange={(e) => update('social_whatsapp', e.target.value || null)} placeholder="+44 7700 000000" className="flex-1 h-10 rounded-lg border border-neutral-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-black" />
              </div>
            </div>
          </div>

          <button
            onClick={handleSave}
            disabled={saving}
            className="w-full h-12 bg-black text-white font-semibold rounded-xl text-base hover:bg-neutral-800 transition-colors disabled:opacity-50"
          >
            {saving ? 'Saving...' : 'Save changes'}
          </button>
        </div>

        {/* Live preview */}
        <div className="hidden lg:block sticky top-6 self-start">
          <p className="text-xs font-medium text-neutral-500 mb-3 text-center">Live preview</p>
          <div className="w-[320px] mx-auto max-h-[600px] overflow-y-auto rounded-3xl border-4 border-neutral-800 shadow-2xl">
            <MiniSitePreview business={previewBiz} services={services} reviews={[]} />
          </div>
        </div>
      </div>
    </div>
  )
}
