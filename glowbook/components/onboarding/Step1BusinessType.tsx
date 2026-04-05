'use client'

import { BusinessType } from '@/types'
import { BUSINESS_TYPE_LABELS, BUSINESS_TYPE_ICONS } from '@/lib/prefilled-services'
import { cn } from '@/lib/utils'

const BUSINESS_TYPES: BusinessType[] = [
  'hair', 'nails', 'lashes', 'brows', 'spa', 'barber', 'skincare', 'makeup', 'massage', 'other',
]

interface Props {
  selected: BusinessType | null
  onSelect: (type: BusinessType) => void
  onNext: () => void
}

export function Step1BusinessType({ selected, onSelect, onNext }: Props) {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-black mb-2">What type of business are you?</h1>
        <p className="text-neutral-500 text-sm">We&apos;ll personalise your setup based on your answer.</p>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-8">
        {BUSINESS_TYPES.map((type) => (
          <button
            key={type}
            onClick={() => onSelect(type)}
            className={cn(
              'flex flex-col items-center gap-2 p-5 rounded-xl border-2 transition-all text-left',
              selected === type
                ? 'border-black bg-black text-white'
                : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400'
            )}
          >
            <span className="text-2xl">{BUSINESS_TYPE_ICONS[type]}</span>
            <span className="text-sm font-semibold">{BUSINESS_TYPE_LABELS[type]}</span>
          </button>
        ))}
      </div>

      <button
        onClick={onNext}
        disabled={!selected}
        className="w-full h-12 bg-black text-white font-semibold rounded-xl text-base hover:bg-neutral-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Continue →
      </button>
    </div>
  )
}
