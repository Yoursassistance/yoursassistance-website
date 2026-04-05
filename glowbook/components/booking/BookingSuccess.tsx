'use client'

import { CheckCircle, CalendarPlus } from 'lucide-react'
import { Business, TemplateTokens } from '@/types'
import { BookingData } from './BookingModal'
import { generateICSContent, formatDate, formatTime } from '@/lib/utils'

interface Props {
  data: BookingData
  business: Business
  tokens: TemplateTokens
  bookingId: string
  onClose: () => void
}

export function BookingSuccess({ data, business, tokens, onClose }: Props) {
  function downloadCalendar() {
    const ics = generateICSContent({
      serviceName: data.service!.name,
      businessName: business.name,
      date: data.date,
      time: data.time,
      durationMinutes: data.service!.duration_minutes,
      location: business.location,
    })
    const blob = new Blob([ics], { type: 'text/calendar' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'appointment.ics'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="text-center py-4">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4" style={{ backgroundColor: tokens.accent + '20' }}>
        <CheckCircle size={32} style={{ color: tokens.accent }} />
      </div>
      <h3 style={{ fontFamily: tokens.headingFont, color: tokens.text, fontSize: 22, fontWeight: 700 }} className="mb-2">
        You&apos;re booked!
      </h3>
      <p style={{ color: tokens.muted, fontSize: 14 }} className="mb-6 leading-relaxed">
        Your appointment for <strong style={{ color: tokens.text }}>{data.service?.name}</strong> at{' '}
        <strong style={{ color: tokens.text }}>{business.name}</strong> is confirmed.
        <br />
        <span className="text-sm">{formatDate(data.date)} at {formatTime(data.time)}</span>
      </p>
      <p style={{ color: tokens.muted, fontSize: 13 }} className="mb-6">
        A confirmation has been sent to <strong style={{ color: tokens.text }}>{data.email}</strong>.
      </p>

      <button
        onClick={downloadCalendar}
        className="w-full py-3 mb-3 flex items-center justify-center gap-2 rounded-xl border font-medium text-sm transition-all hover:opacity-80"
        style={{
          backgroundColor: tokens.card,
          color: tokens.text,
          border: `1px solid ${tokens.cardBorder}`,
          borderRadius: tokens.borderRadius,
          fontFamily: tokens.bodyFont,
        }}
      >
        <CalendarPlus size={16} style={{ color: tokens.accent }} />
        Add to calendar
      </button>

      <button
        onClick={onClose}
        className="w-full py-3 font-semibold transition-all"
        style={{
          backgroundColor: tokens.accent,
          color: tokens.btnText,
          borderRadius: tokens.borderRadius,
          fontSize: 15,
          fontFamily: tokens.bodyFont,
        }}
      >
        Done
      </button>
    </div>
  )
}
