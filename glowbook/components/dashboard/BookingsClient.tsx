'use client'

import { useState } from 'react'
import { Booking, Service, BookingStatus } from '@/types'
import { formatDate, formatTime, formatCurrency } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'

type BookingWithService = Booking & { service: Service }

const FILTERS: { value: 'upcoming' | 'past' | 'cancelled' | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'upcoming', label: 'Upcoming' },
  { value: 'past', label: 'Past' },
  { value: 'cancelled', label: 'Cancelled' },
]

export function BookingsClient({ bookings: initialBookings }: { bookings: BookingWithService[] }) {
  const [bookings, setBookings] = useState(initialBookings)
  const [filter, setFilter] = useState<'upcoming' | 'past' | 'cancelled' | 'all'>('upcoming')

  const today = new Date().toISOString().split('T')[0]

  const filtered = bookings.filter((b) => {
    if (filter === 'all') return true
    if (filter === 'upcoming') return b.booking_date >= today && b.status === 'confirmed'
    if (filter === 'past') return b.booking_date < today || b.status === 'completed'
    if (filter === 'cancelled') return b.status === 'cancelled'
    return true
  })

  async function handleCancel(bookingId: string) {
    if (!confirm('Cancel this booking? The client will be notified.')) return
    const res = await fetch(`/api/bookings/${bookingId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'cancelled' }),
    })
    if (res.ok) {
      setBookings((prev) => prev.map((b) => b.id === bookingId ? { ...b, status: 'cancelled' as BookingStatus } : b))
      toast.success('Booking cancelled')
    } else {
      toast.error('Failed to cancel booking')
    }
  }

  const statusVariant = (status: BookingStatus) => {
    if (status === 'confirmed') return 'success'
    if (status === 'cancelled') return 'error'
    return 'neutral'
  }

  return (
    <div className="pb-20 sm:pb-0">
      <h1 className="text-2xl font-bold text-black mb-6">Bookings</h1>

      {/* Filters */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
              filter === f.value ? 'bg-black text-white' : 'bg-white border border-neutral-300 text-neutral-600 hover:border-black'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <div className="flex flex-col gap-3">
          {filtered.map((booking) => (
            <div key={booking.id} className="bg-white rounded-2xl border border-neutral-200 p-4">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div>
                  <p className="font-semibold text-black">{booking.client_first_name} {booking.client_last_name}</p>
                  <p className="text-sm text-neutral-500">{booking.service?.name}</p>
                </div>
                <Badge variant={statusVariant(booking.status)}>
                  {booking.status}
                </Badge>
              </div>
              <div className="flex items-center gap-4 text-sm text-neutral-600 mb-3">
                <span>{formatDate(booking.booking_date)}</span>
                <span>{formatTime(booking.booking_time)}</span>
                <span className="font-medium text-black">{formatCurrency(booking.service?.price_cents || 0, booking.service?.currency || 'AUD')}</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-neutral-400">
                <a href={`mailto:${booking.client_email}`} className="hover:text-black">{booking.client_email}</a>
                <span>·</span>
                <span>{booking.client_phone}</span>
              </div>
              {booking.notes && (
                <p className="text-xs text-neutral-500 mt-2 italic">&ldquo;{booking.notes}&rdquo;</p>
              )}
              {booking.status === 'confirmed' && booking.booking_date >= today && (
                <div className="flex gap-2 mt-3 pt-3 border-t border-neutral-100">
                  <button
                    onClick={() => handleCancel(booking.id)}
                    className="text-xs text-red-500 hover:text-red-700 font-medium"
                  >
                    Cancel booking
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-neutral-400">No bookings in this category</p>
        </div>
      )}
    </div>
  )
}
