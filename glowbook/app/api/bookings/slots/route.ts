import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const businessId = searchParams.get('business_id')
  const date = searchParams.get('date')

  if (!businessId || !date) {
    return NextResponse.json({ taken: [] })
  }

  const supabase = createAdminClient()
  const { data } = await supabase
    .from('bookings')
    .select('booking_time')
    .eq('business_id', businessId)
    .eq('booking_date', date)
    .eq('status', 'confirmed')

  const taken = (data || []).map((b: { booking_time: string }) => b.booking_time)
  return NextResponse.json({ taken })
}
