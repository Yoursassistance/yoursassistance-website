'use client'

import { TemplateType, BusinessType } from '@/types'
import { TEMPLATES, TEMPLATE_ORDER } from '@/lib/templates'
import { cn } from '@/lib/utils'

interface Props {
  selected: TemplateType | null
  businessType: BusinessType
  onSelect: (template: TemplateType) => void
  onNext: () => void
  onBack: () => void
}

export function Step3Template({ selected, onSelect, onNext, onBack }: Props) {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-black mb-2">Choose your style</h1>
        <p className="text-neutral-500 text-sm">Pick a template that matches your brand. You can always change it later.</p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        {TEMPLATE_ORDER.map((key) => {
          const t = TEMPLATES[key]
          return (
            <button
              key={key}
              onClick={() => onSelect(key)}
              className={cn(
                'rounded-2xl overflow-hidden border-2 transition-all text-left',
                selected === key ? 'border-black ring-2 ring-black ring-offset-2' : 'border-neutral-200 hover:border-neutral-400'
              )}
            >
              {/* Mini preview */}
              <div className="aspect-[3/4] p-3 flex flex-col gap-2" style={{ backgroundColor: t.bg }}>
                {/* Avatar */}
                <div className="w-10 h-10 rounded-full mx-auto" style={{ backgroundColor: t.accent, opacity: 0.85 }} />
                {/* Name */}
                <div className="text-center">
                  <div className="h-2 rounded-full w-3/4 mx-auto mb-1" style={{ backgroundColor: t.text, opacity: 0.7 }} />
                  <div className="h-1.5 rounded-full w-1/2 mx-auto" style={{ backgroundColor: t.text, opacity: 0.35 }} />
                </div>
                {/* Service cards */}
                {[1, 2].map((i) => (
                  <div
                    key={i}
                    className="rounded-lg p-2"
                    style={{ backgroundColor: t.card, border: `1px solid ${t.cardBorder}` }}
                  >
                    <div className="h-1.5 rounded w-2/3 mb-1" style={{ backgroundColor: t.text, opacity: 0.5 }} />
                    <div className="h-1.5 rounded w-1/3" style={{ backgroundColor: t.accent, opacity: 0.8 }} />
                  </div>
                ))}
                {/* CTA button */}
                <div className="mt-auto">
                  <div
                    className="rounded-lg py-2 text-center"
                    style={{
                      backgroundColor: t.accent,
                      borderRadius: t.borderRadius,
                    }}
                  >
                    <div className="h-1.5 rounded w-1/2 mx-auto" style={{ backgroundColor: t.btnText, opacity: 0.8 }} />
                  </div>
                </div>
              </div>
              {/* Label */}
              <div className="p-3 bg-white border-t border-neutral-100">
                <p className="font-semibold text-sm text-black">{t.name}</p>
                <p className="text-xs text-neutral-500 mt-0.5 leading-tight">{t.description}</p>
              </div>
            </button>
          )
        })}
      </div>

      <div className="flex gap-3">
        <button
          onClick={onBack}
          className="h-12 px-6 border border-neutral-300 rounded-xl text-sm font-medium text-neutral-700 hover:bg-neutral-50 transition-colors"
        >
          Back
        </button>
        <button
          onClick={onNext}
          disabled={!selected}
          className="flex-1 h-12 bg-black text-white font-semibold rounded-xl text-base hover:bg-neutral-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Continue →
        </button>
      </div>
    </div>
  )
}
