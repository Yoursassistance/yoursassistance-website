'use client'

import { useState } from 'react'
import { Calendar, Clock, User, DollarSign } from 'lucide-react'
import { Business, TemplateTokens } from '@/types'
import { BookingData } from './BookingModal'
import { formatCurrency, formatDate, formatTime, formatDuration } from '@/lib/utils'
import { toast } from 'sonner'

interface Props {
  data: BookingData
  business: Business
  tokens: TemplateTokens
  onConfirm: (bookingId: string) => void
}

export function BookingStepConfirmation({ data, business, tokens, onConfirm }: Props) {
  const [loading, setLoading] = useState(false)

  async function handleConfirm() {
    setLoading(true)
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          business_id: business.id,
          service_id: data.service!.id,
          client_first_name: data.firstName,
          client_last_name: data.lastName,
          client_email: data.email,
          client_phone: data.phone,
          notes: data.notes || null,
          booking_date: data.date,
          booking_time: data.time,
        }),
      })
      const result = await res.json()
      if (!res.ok) {
        toast.error(result.error || 'Booking failed. Please try again.')
        setLoading(false)
        return
      }
      onConfirm(result.id)
    } catch {
      toast.error('Something went wrong. Please try again.')
      setLoading(false)
    }
  }

  const rowStyle = { borderBottom: `1px solid ${tokens.cardBorder}` }

  return (
    <div>
      <div
        className="rounded-xl overflow-hidden mb-6"
        style={{ backgroundColor: tokens.card, border: `1px solid ${tokens.cardBorder}` }}
      >
        {/* Service */}
        <div className="flex items-start gap-3 p-4" style={rowStyle}>
          <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: tokens.accent + '20' }}>
            <DollarSign size={14} style={{ color: tokens.accent }} />
          </div>
          <div className="flex-1">
            <p style={{ color: tokens.muted, fontSize: 11 }}>Service</p>
            <p style={{ color: tokens.text, fontSize: 14, fontWeight: 600 }}>{data.service?.name}</p>
            <p style={{ color: tokens.accent, fontSize: 13, fontWeight: 600 }}>
              {formatCurrency(data.service!.price_cents, data.service!.currency)}
              {data.service?.deposit_cents ? ` · Deposit: ${formatCurrency(data.service.deposit_cents, data.service.currency)}` : ''}
            </p>
          </div>
        </div>

        {/* Date */}
        <div className="flex items-start gap-3 p-4" style={rowStyle}>
          <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: tokens.accent + '20' }}>
            <Calendar size={14} style={{ color: tokens.accent }} />
          </div>
          <div>
            <p style={{ color: tokens.muted, fontSize: 11 }}>Date</p>
            <p style={{ color: tokens.text, fontSize: 14, fontWeight: 600 }}>{formatDate(data.date)}</p>
          </div>
        </div>

        {/* Time */}
        <div className="flex items-start gap-3 p-4" style={rowStyle}>
          <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: tokens.accent + '20' }}>
            <Clock size={14} style={{ color: tokens.accent }} />
          </div>
          <div>
            <p style={{ color: tokens.muted, fontSize: 11 }}>Time</p>
            <p style={{ color: tokens.text, fontSize: 14, fontWeight: 600 }}>{formatTime(data.time)}</p>
            <p style={{ color: tokens.muted, fontSize: 12 }}>{formatDuration(data.service!.duration_minutes)}</p>
          </div>
        </div>

        {/* Client */}
        <div className="flex items-start gap-3 p-4">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: tokens.accent + '20' }}>
            <User size={14} style={{ color: tokens.accent }} />
          </div>
          <div>
            <p style={{ color: tokens.muted, fontSize: 11 }}>Client</p>
            <p style={{ color: tokens.text, fontSize: 14, fontWeight: 600 }}>{data.firstName} {data.lastName}</p>
            <p style={{ color: tokens.muted, fontSize: 12 }}>{data.email}</p>
          </div>
        </div>
      </div>

      {data.notes && (
        <div className="rounded-xl p-4 mb-6" style={{ backgroundColor: tokens.card, border: `1px solid ${tokens.cardBorder}` }}>
          <p style={{ color: tokens.muted, fontSize: 11 }} className="mb-1">Notes</p>
          <p style={{ color: tokens.text, fontSize: 13 }}>{data.notes}</p>
        </div>
      )}

      <button
        onClick={handleConfirm}
        disabled={loading}
        className="w-full py-3.5 font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed"
        style={{
          backgroundColor: tokens.accent,
          color: tokens.btnText,
          borderRadius: tokens.borderRadius,
          fontSize: 15,
          fontFamily: tokens.bodyFont,
        }}
      >
        {loading ? 'Confirming...' : 'Confirm booking'}
      </button>
      <p style={{ color: tokens.muted, fontSize: 11 }} className="text-center mt-3">
        You&apos;ll receive a confirmation email shortly.
      </p>
    </div>
  )
}
