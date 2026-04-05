import { createServerSupabaseClient } from '@/lib/supabase'
import { Metadata } from 'next'
import { BookingsClient } from '@/components/dashboard/BookingsClient'
import { Booking, Service } from '@/types'

export const metadata: Metadata = { title: 'Bookings' }

export default async function BookingsPage() {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: business } = await supabase
    .from('businesses')
    .select('id')
    .eq('owner_id', user!.id)
    .single()

  if (!business) return null

  const { data } = await supabase
    .from('bookings')
    .select('*, service:services(*)')
    .eq('business_id', business.id)
    .order('booking_date', { ascending: false })
    .order('booking_time', { ascending: false })

  return <BookingsClient bookings={(data || []) as (Booking & { service: Service })[]} />
}
