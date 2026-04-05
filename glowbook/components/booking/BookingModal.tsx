'use client'

import { useState } from 'react'
import { X, ChevronLeft } from 'lucide-react'
import { Business, Service } from '@/types'
import { getTemplateTokens } from '@/lib/templates'
import { BookingStepService } from './BookingStepService'
import { BookingStepDateTime } from './BookingStepDateTime'
import { BookingStepDetails } from './BookingStepDetails'
import { BookingStepConfirmation } from './BookingStepConfirmation'
import { BookingSuccess } from './BookingSuccess'

interface Props {
  open: boolean
  onClose: () => void
  business: Business
  services: Service[]
  initialService: Service | null
}

export interface BookingData {
  service: Service | null
  date: string
  time: string
  firstName: string
  lastName: string
  email: string
  phone: string
  notes: string
}

const INITIAL_DATA: BookingData = {
  service: null,
  date: '',
  time: '',
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  notes: '',
}

export function BookingModal({ open, onClose, business, services, initialService }: Props) {
  const tokens = getTemplateTokens(business.template, business.accent_color_override)
  const [step, setStep] = useState<'service' | 'datetime' | 'details' | 'confirm' | 'success'>(
    initialService ? 'datetime' : 'service'
  )
  const [data, setData] = useState<BookingData>({
    ...INITIAL_DATA,
    service: initialService,
  })
  const [bookingId, setBookingId] = useState<string | null>(null)

  function update<K extends keyof BookingData>(key: K, value: BookingData[K]) {
    setData((prev) => ({ ...prev, [key]: value }))
  }

  function handleClose() {
    setStep(initialService ? 'datetime' : 'service')
    setData({ ...INITIAL_DATA, service: initialService })
    setBookingId(null)
    onClose()
  }

  function handleSuccess(id: string) {
    setBookingId(id)
    setStep('success')
  }

  const stepTitles = {
    service: 'Choose a service',
    datetime: 'Pick a date & time',
    details: 'Your details',
    confirm: 'Confirm booking',
    success: 'Booking confirmed!',
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/50 booking-overlay"
        onClick={step !== 'success' ? handleClose : undefined}
      />

      {/* Sheet */}
      <div
        className="relative w-full sm:max-w-md max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-2xl shadow-2xl"
        style={{ backgroundColor: tokens.bg }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-5 pb-4 sticky top-0 z-10" style={{ backgroundColor: tokens.bg }}>
          <div className="flex items-center gap-3">
            {step !== 'service' && step !== 'success' && (
              <button
                onClick={() => {
                  if (step === 'datetime') setStep(initialService ? 'service' : 'service')
                  else if (step === 'details') setStep('datetime')
                  else if (step === 'confirm') setStep('details')
                }}
                className="w-8 h-8 flex items-center justify-center rounded-full transition-opacity hover:opacity-70"
                style={{ backgroundColor: tokens.card }}
              >
                <ChevronLeft size={18} style={{ color: tokens.text }} />
              </button>
            )}
            <h2
              style={{
                fontFamily: tokens.headingFont,
                color: tokens.text,
                fontSize: 18,
                fontWeight: 700,
              }}
            >
              {stepTitles[step]}
            </h2>
          </div>
          <button
            onClick={handleClose}
            className="w-8 h-8 flex items-center justify-center rounded-full transition-opacity hover:opacity-70"
            style={{ backgroundColor: tokens.card }}
          >
            <X size={16} style={{ color: tokens.text }} />
          </button>
        </div>

        {/* Content */}
        <div className="px-5 pb-8">
          {step === 'service' && (
            <BookingStepService
              services={services}
              selected={data.service}
              tokens={tokens}
              onSelect={(s) => {
                update('service', s)
                setStep('datetime')
              }}
            />
          )}
          {step === 'datetime' && (
            <BookingStepDateTime
              business={business}
              service={data.service!}
              selectedDate={data.date}
              selectedTime={data.time}
              tokens={tokens}
              onSelect={(date, time) => {
                update('date', date)
                update('time', time)
              }}
              onNext={() => setStep('details')}
            />
          )}
          {step === 'details' && (
            <BookingStepDetails
              data={data}
              tokens={tokens}
              onUpdate={update}
              onNext={() => setStep('confirm')}
            />
          )}
          {step === 'confirm' && (
            <BookingStepConfirmation
              data={data}
              business={business}
              tokens={tokens}
              onConfirm={handleSuccess}
            />
          )}
          {step === 'success' && (
            <BookingSuccess
              data={data}
              business={business}
              tokens={tokens}
              bookingId={bookingId!}
              onClose={handleClose}
            />
          )}
        </div>
      </div>
    </div>
  )
}
