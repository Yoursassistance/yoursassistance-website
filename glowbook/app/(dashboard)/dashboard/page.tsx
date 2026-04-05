import { createServerSupabaseClient } from '@/lib/supabase'
import { Metadata } from 'next'
import Link from 'next/link'
import { CalendarDays, Eye, Star, ArrowRight } from 'lucide-react'
import { Booking, Review, Business } from '@/types'
import { formatCurrency, formatDate, formatTime } from '@/lib/utils'

export const metadata: Metadata = { title: 'Dashboard' }

export default async function DashboardPage() {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: business } = await supabase
    .from('businesses')
    .select('*')
    .eq('owner_id', user!.id)
    .single()

  if (!business) return null

  const today = new Date().toISOString().split('T')[0]
  const weekStart = new Date()
  weekStart.setDate(weekStart.getDate() - weekStart.getDay() + 1)
  const weekStartStr = weekStart.toISOString().split('T')[0]

  const [todayBookingsRes, weekBookingsRes, pendingReviewsRes, servicesRes] = await Promise.all([
    supabase
      .from('bookings')
      .select('*, service:services(*)')
      .eq('business_id', business.id)
      .eq('booking_date', today)
      .eq('status', 'confirmed')
      .order('booking_time'),
    supabase
      .from('bookings')
      .select('id')
      .eq('business_id', business.id)
      .gte('booking_date', weekStartStr)
      .eq('status', 'confirmed'),
    supabase
      .from('reviews')
      .select('*')
      .eq('business_id', business.id)
      .eq('status', 'pending')
      .order('created_at', { ascending: false })
      .limit(3),
    supabase
      .from('services')
      .select('id')
      .eq('business_id', business.id)
      .eq('is_visible', true),
  ])

  const todayBookings = (todayBookingsRes.data || []) as (Booking & { service: { name: string; price_cents: number; currency: string } })[]
  const weekBookingCount = weekBookingsRes.data?.length || 0
  const pendingReviews = (pendingReviewsRes.data || []) as Review[]
  const serviceCount = servicesRes.data?.length || 0

  return (
    <div className="pb-20 sm:pb-0">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-black">Good morning! 👋</h1>
        <p className="text-neutral-500 text-sm mt-1">Here&apos;s what&apos;s happening with your business today.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-2xl border border-neutral-200 p-4">
          <div className="flex items-center gap-2 mb-2">
            <CalendarDays size={16} className="text-neutral-400" />
            <span className="text-xs font-medium text-neutral-500">Today&apos;s bookings</span>
          </div>
          <p className="text-2xl font-bold text-black">{todayBookings.length}</p>
        </div>
        <div className="bg-white rounded-2xl border border-neutral-200 p-4">
          <div className="flex items-center gap-2 mb-2">
            <CalendarDays size={16} className="text-neutral-400" />
            <span className="text-xs font-medium text-neutral-500">This week</span>
          </div>
          <p className="text-2xl font-bold text-black">{weekBookingCount}</p>
        </div>
        <div className="bg-white rounded-2xl border border-neutral-200 p-4 col-span-2 sm:col-span-1">
          <div className="flex items-center gap-2 mb-2">
            <Star size={16} className="text-neutral-400" />
            <span className="text-xs font-medium text-neutral-500">Reviews pending</span>
          </div>
          <p className="text-2xl font-bold text-black">{pendingReviews.length}</p>
        </div>
      </div>

      {/* Today's bookings */}
      <div className="bg-white rounded-2xl border border-neutral-200 p-5 mb-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-black">Today&apos;s appointments</h2>
          <Link href="/dashboard/bookings" className="text-xs text-neutral-500 hover:text-black flex items-center gap-1">
            View all <ArrowRight size={12} />
          </Link>
        </div>
        {todayBookings.length > 0 ? (
          <div className="flex flex-col gap-3">
            {todayBookings.map((booking) => (
              <div key={booking.id} className="flex items-center gap-3 p-3 rounded-xl bg-neutral-50">
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm text-black">{booking.client_first_name} {booking.client_last_name}</p>
                  <p className="text-xs text-neutral-500">{booking.service?.name}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-black">{formatTime(booking.booking_time)}</p>
                  <p className="text-xs text-neutral-500">{formatCurrency(booking.service?.price_cents || 0, booking.service?.currency || 'AUD')}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-neutral-400 py-4 text-center">No appointments today</p>
        )}
      </div>

      {/* Pending reviews */}
      {pendingReviews.length > 0 && (
        <div className="bg-white rounded-2xl border border-neutral-200 p-5 mb-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-black">Reviews awaiting approval</h2>
            <Link href="/dashboard/reviews" className="text-xs text-neutral-500 hover:text-black flex items-center gap-1">
              View all <ArrowRight size={12} />
            </Link>
          </div>
          <div className="flex flex-col gap-3">
            {pendingReviews.map((review) => (
              <div key={review.id} className="p-3 rounded-xl bg-amber-50 border border-amber-100">
                <div className="flex items-center gap-1 mb-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} width={12} height={12} viewBox="0 0 24 24" fill={i < review.rating ? '#f59e0b' : 'transparent'} stroke="#f59e0b" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm text-neutral-800 line-clamp-2">&ldquo;{review.text}&rdquo;</p>
                <p className="text-xs text-neutral-500 mt-1">— {review.client_first_name}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick links */}
      <div className="grid grid-cols-2 gap-4">
        <Link href="/dashboard/services" className="bg-white rounded-2xl border border-neutral-200 p-4 hover:border-black transition-colors">
          <p className="font-semibold text-sm text-black">{serviceCount} services</p>
          <p className="text-xs text-neutral-500 mt-0.5">Manage your services →</p>
        </Link>
        <Link href="/dashboard/editor" className="bg-white rounded-2xl border border-neutral-200 p-4 hover:border-black transition-colors">
          <p className="font-semibold text-sm text-black">Edit page</p>
          <p className="text-xs text-neutral-500 mt-0.5">Update your booking page →</p>
        </Link>
      </div>
    </div>
  )
}
