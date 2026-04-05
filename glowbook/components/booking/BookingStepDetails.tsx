'use client'

import { TemplateTokens } from '@/types'
import { BookingData } from './BookingModal'

interface Props {
  data: BookingData
  tokens: TemplateTokens
  onUpdate: <K extends keyof BookingData>(key: K, value: BookingData[K]) => void
  onNext: () => void
}

const inputStyle = (tokens: TemplateTokens) => ({
  backgroundColor: tokens.card,
  color: tokens.text,
  borderColor: tokens.cardBorder,
  fontFamily: tokens.bodyFont,
})

export function BookingStepDetails({ data, tokens, onUpdate, onNext }: Props) {
  const canProceed = data.firstName.trim() && data.lastName.trim() && data.email.trim() && data.phone.trim()

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium mb-1.5" style={{ color: tokens.muted }}>First name *</label>
          <input
            type="text"
            value={data.firstName}
            onChange={(e) => onUpdate('firstName', e.target.value)}
            placeholder="Jane"
            className="w-full h-10 rounded-lg px-3 text-sm border focus:outline-none focus:ring-2 transition-all"
            style={{ ...inputStyle(tokens), '--tw-ring-color': tokens.accent } as React.CSSProperties}
          />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1.5" style={{ color: tokens.muted }}>Last name *</label>
          <input
            type="text"
            value={data.lastName}
            onChange={(e) => onUpdate('lastName', e.target.value)}
            placeholder="Smith"
            className="w-full h-10 rounded-lg px-3 text-sm border focus:outline-none focus:ring-2 transition-all"
            style={inputStyle(tokens)}
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium mb-1.5" style={{ color: tokens.muted }}>Email *</label>
        <input
          type="email"
          value={data.email}
          onChange={(e) => onUpdate('email', e.target.value)}
          placeholder="you@example.com"
          className="w-full h-10 rounded-lg px-3 text-sm border focus:outline-none focus:ring-2 transition-all"
          style={inputStyle(tokens)}
        />
      </div>

      <div>
        <label className="block text-xs font-medium mb-1.5" style={{ color: tokens.muted }}>Phone *</label>
        <input
          type="tel"
          value={data.phone}
          onChange={(e) => onUpdate('phone', e.target.value)}
          placeholder="+44 7700 000000"
          className="w-full h-10 rounded-lg px-3 text-sm border focus:outline-none focus:ring-2 transition-all"
          style={inputStyle(tokens)}
        />
      </div>

      <div>
        <label className="block text-xs font-medium mb-1.5" style={{ color: tokens.muted }}>Notes (optional)</label>
        <textarea
          value={data.notes}
          onChange={(e) => onUpdate('notes', e.target.value)}
          placeholder="Any requests or information for your appointment..."
          rows={3}
          className="w-full rounded-lg px-3 py-2 text-sm border focus:outline-none focus:ring-2 transition-all resize-none"
          style={inputStyle(tokens)}
        />
      </div>

      <button
        onClick={onNext}
        disabled={!canProceed}
        className="w-full py-3.5 font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed mt-2"
        style={{
          backgroundColor: tokens.accent,
          color: tokens.btnText,
          borderRadius: tokens.borderRadius,
          fontSize: 15,
          fontFamily: tokens.bodyFont,
        }}
      >
        Review booking →
      </button>
    </div>
  )
}
