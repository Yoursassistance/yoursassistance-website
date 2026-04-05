'use client'

import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Business, Service, TemplateTokens, BusinessHours } from '@/types'
import { generateTimeSlots, formatTime, DAY_NAMES } from '@/lib/utils'
import { cn } from '@/lib/utils'

interface Props {
  business: Business
  service: Service
  selectedDate: string
  selectedTime: string
  tokens: TemplateTokens
  onSelect: (date: string, time: string) => void
  onNext: () => void
}

function getDayName(date: Date): string {
  const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday']
  return days[date.getDay()]
}

export function BookingStepDateTime({ business, service, selectedDate, selectedTime, tokens, onSelect, onNext }: Props) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const [currentMonth, setCurrentMonth] = useState(new Date(today.getFullYear(), today.getMonth(), 1))
  const [takenSlots, setTakenSlots] = useState<string[]>([])

  useEffect(() => {
    if (!selectedDate) return
    // Fetch taken slots for selected date
    fetch(`/api/bookings/slots?business_id=${business.id}&date=${selectedDate}&duration=${service.duration_minutes}`)
      .then((r) => r.json())
      .then((data) => setTakenSlots(data.taken || []))
      .catch(() => setTakenSlots([]))
  }, [selectedDate, business.id, service.duration_minutes])

  const hours = business.hours as BusinessHours

  function isDayOpen(date: Date): boolean {
    if (date < today) return false
    const dayName = getDayName(date)
    const dayHours = hours[dayName as keyof BusinessHours] as { open: boolean } | undefined
    return dayHours?.open ?? false
  }

  function getAvailableSlots(date: Date): string[] {
    const dayName = getDayName(date)
    const dayHours = hours[dayName as keyof BusinessHours] as { open: boolean; from: string; to: string } | undefined
    if (!dayHours?.open) return []
    const slots = generateTimeSlots(dayHours.from, dayHours.to, service.duration_minutes)
    return slots.filter((s) => !takenSlots.includes(s))
  }

  // Build calendar grid
  const year = currentMonth.getFullYear()
  const month = currentMonth.getMonth()
  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)
  const startOffset = (firstDay.getDay() + 6) % 7 // Mon = 0
  const days: (Date | null)[] = []
  for (let i = 0; i < startOffset; i++) days.push(null)
  for (let d = 1; d <= lastDay.getDate(); d++) days.push(new Date(year, month, d))

  const selectedDateObj = selectedDate ? new Date(selectedDate + 'T00:00:00') : null
  const availableSlots = selectedDateObj ? getAvailableSlots(selectedDateObj) : []

  const monthLabel = currentMonth.toLocaleDateString('en-AU', { month: 'long', year: 'numeric' })

  return (
    <div>
      {/* Calendar header */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => setCurrentMonth(new Date(year, month - 1, 1))}
          className="w-8 h-8 flex items-center justify-center rounded-lg transition-opacity hover:opacity-70"
          style={{ backgroundColor: tokens.card }}
        >
          <ChevronLeft size={16} style={{ color: tokens.text }} />
        </button>
        <p style={{ color: tokens.text, fontWeight: 600, fontSize: 14 }}>{monthLabel}</p>
        <button
          onClick={() => setCurrentMonth(new Date(year, month + 1, 1))}
          className="w-8 h-8 flex items-center justify-center rounded-lg transition-opacity hover:opacity-70"
          style={{ backgroundColor: tokens.card }}
        >
          <ChevronRight size={16} style={{ color: tokens.text }} />
        </button>
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7 mb-2">
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
          <div key={i} className="text-center py-1">
            <span style={{ color: tokens.muted, fontSize: 11, fontWeight: 600 }}>{d}</span>
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1 mb-6">
        {days.map((date, i) => {
          if (!date) return <div key={i} />
          const isOpen = isDayOpen(date)
          const dateStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
          const isSelected = dateStr === selectedDate
          return (
            <button
              key={i}
              disabled={!isOpen}
              onClick={() => onSelect(dateStr, '')}
              className="aspect-square flex items-center justify-center rounded-lg text-sm font-medium transition-all"
              style={{
                backgroundColor: isSelected ? tokens.accent : isOpen ? tokens.card : 'transparent',
                color: isSelected ? tokens.btnText : isOpen ? tokens.text : tokens.muted,
                border: isSelected ? `2px solid ${tokens.accent}` : `1px solid transparent`,
                opacity: isOpen ? 1 : 0.3,
              }}
            >
              {date.getDate()}
            </button>
          )
        })}
      </div>

      {/* Time slots */}
      {selectedDate && (
        <div className="mb-6">
          <p style={{ color: tokens.muted, fontSize: 11, letterSpacing: '0.1em', fontWeight: 600 }} className="uppercase mb-3">
            Available times
          </p>
          {availableSlots.length > 0 ? (
            <div className="grid grid-cols-3 gap-2">
              {availableSlots.map((slot) => (
                <button
                  key={slot}
                  onClick={() => onSelect(selectedDate, slot)}
                  className="py-2.5 rounded-lg text-sm font-medium transition-all"
                  style={{
                    backgroundColor: selectedTime === slot ? tokens.accent : tokens.card,
                    color: selectedTime === slot ? tokens.btnText : tokens.text,
                    border: `1px solid ${selectedTime === slot ? tokens.accent : tokens.cardBorder}`,
                    borderRadius: tokens.borderRadius,
                  }}
                >
                  {formatTime(slot)}
                </button>
              ))}
            </div>
          ) : (
            <p style={{ color: tokens.muted, fontSize: 13 }}>No available times on this date.</p>
          )}
        </div>
      )}

      <button
        onClick={onNext}
        disabled={!selectedDate || !selectedTime}
        className="w-full py-3.5 font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed"
        style={{
          backgroundColor: tokens.accent,
          color: tokens.btnText,
          borderRadius: tokens.borderRadius,
          fontSize: 15,
          fontFamily: tokens.bodyFont,
        }}
      >
        Continue →
      </button>
    </div>
  )
}
