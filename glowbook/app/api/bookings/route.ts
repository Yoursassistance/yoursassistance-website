import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const {
      business_id,
      service_id,
      client_first_name,
      client_last_name,
      client_email,
      client_phone,
      notes,
      booking_date,
      booking_time,
    } = body

    if (!business_id || !service_id || !client_first_name || !client_last_name || !client_email || !client_phone || !booking_date || !booking_time) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const supabase = createAdminClient()

    // Check for double-booking
    const { data: existing } = await supabase
      .from('bookings')
      .select('id')
      .eq('business_id', business_id)
      .eq('booking_date', booking_date)
      .eq('booking_time', booking_time)
      .eq('status', 'confirmed')
      .single()

    if (existing) {
      return NextResponse.json({ error: 'This time slot is no longer available' }, { status: 409 })
    }

    const { data, error } = await supabase
      .from('bookings')
      .insert({
        business_id,
        service_id,
        client_first_name,
        client_last_name,
        client_email,
        client_phone,
        notes: notes || null,
        booking_date,
        booking_time,
        status: 'confirmed',
        review_requested: false,
      })
      .select()
      .single()

    if (error) {
      console.error('Booking insert error:', error)
      return NextResponse.json({ error: 'Failed to create booking' }, { status: 500 })
    }

    // Send confirmation email (async, don't block)
    sendConfirmationEmail(data.id).catch(console.error)

    return NextResponse.json(data, { status: 201 })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

async function sendConfirmationEmail(bookingId: string) {
  if (!process.env.RESEND_API_KEY) return

  const supabase = createAdminClient()
  const { data: booking } = await supabase
    .from('bookings')
    .select('*, service:services(*), business:businesses(*)')
    .eq('id', bookingId)
    .single()

  if (!booking) return

  const { Resend } = await import('resend')
  const resend = new Resend(process.env.RESEND_API_KEY)

  await resend.emails.send({
    from: 'GlowBook <noreply@glowbook.io>',
    to: booking.client_email,
    subject: `Booking confirmed: ${booking.service.name} at ${booking.business.name}`,
    html: `
      <h2>Your booking is confirmed! 🎉</h2>
      <p>Hi ${booking.client_first_name},</p>
      <p>Your appointment has been confirmed:</p>
      <ul>
        <li><strong>Service:</strong> ${booking.service.name}</li>
        <li><strong>Business:</strong> ${booking.business.name}</li>
        <li><strong>Date:</strong> ${booking.booking_date}</li>
        <li><strong>Time:</strong> ${booking.booking_time}</li>
        <li><strong>Location:</strong> ${booking.business.location || 'TBC'}</li>
      </ul>
      <p>If you need to cancel or have any questions, please contact ${booking.business.name} directly.</p>
      <p>Powered by <a href="https://glowbook.io">GlowBook</a></p>
    `,
  })
}
