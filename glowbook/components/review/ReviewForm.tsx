'use client'

import { useState } from 'react'
import { CheckCircle } from 'lucide-react'
import { TemplateTokens } from '@/types'
import { toast } from 'sonner'

interface Props {
  businessId: string
  businessSlug: string
  prefillName: string
  bookingId: string | null
  tokens: TemplateTokens
}

export function ReviewForm({ businessId, businessSlug, prefillName, bookingId, tokens }: Props) {
  const [rating, setRating] = useState(0)
  const [hovered, setHovered] = useState(0)
  const [text, setText] = useState('')
  const [firstName, setFirstName] = useState(prefillName)
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (rating === 0) { toast.error('Please select a star rating'); return }
    if (text.trim().length < 10) { toast.error('Review must be at least 10 characters'); return }
    if (!firstName.trim()) { toast.error('Please enter your first name'); return }

    setLoading(true)
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          business_id: businessId,
          booking_id: bookingId,
          client_first_name: firstName,
          rating,
          text: text.trim(),
        }),
      })
      if (!res.ok) {
        const data = await res.json()
        toast.error(data.error || 'Something went wrong')
        setLoading(false)
        return
      }
      setSubmitted(true)
    } catch {
      toast.error('Something went wrong. Please try again.')
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="text-center py-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4" style={{ backgroundColor: tokens.accent + '20' }}>
          <CheckCircle size={32} style={{ color: tokens.accent }} />
        </div>
        <h2 style={{ fontFamily: tokens.headingFont, color: tokens.text, fontSize: 22, fontWeight: 700 }} className="mb-2">
          Thank you!
        </h2>
        <p style={{ color: tokens.muted, fontSize: 14 }} className="leading-relaxed">
          Your review has been submitted and will appear on the page once approved.
        </p>
      </div>
    )
  }

  const displayRating = hovered || rating

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {/* Star rating */}
      <div
        className="rounded-xl p-5 text-center"
        style={{ backgroundColor: tokens.card, border: `1px solid ${tokens.cardBorder}` }}
      >
        <p style={{ color: tokens.text, fontSize: 14, fontWeight: 600, marginBottom: 12 }}>
          How would you rate your experience?
        </p>
        <div className="flex items-center justify-center gap-3">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              onMouseEnter={() => setHovered(star)}
              onMouseLeave={() => setHovered(0)}
              className="transition-transform hover:scale-110"
              aria-label={`${star} stars`}
            >
              <svg width="36" height="36" viewBox="0 0 24 24" fill={displayRating >= star ? tokens.accent : 'transparent'} stroke={tokens.accent} strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
              </svg>
            </button>
          ))}
        </div>
        {displayRating > 0 && (
          <p style={{ color: tokens.muted, fontSize: 12, marginTop: 8 }}>
            {['', 'Poor', 'Fair', 'Good', 'Great', 'Excellent'][displayRating]}
          </p>
        )}
      </div>

      {/* Review text */}
      <div>
        <label className="block text-sm font-medium mb-1.5" style={{ color: tokens.text }}>
          Your review *
        </label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Tell others about your experience..."
          rows={4}
          minLength={10}
          required
          className="w-full rounded-xl px-4 py-3 text-sm border resize-none focus:outline-none transition-all"
          style={{
            backgroundColor: tokens.card,
            color: tokens.text,
            border: `1px solid ${tokens.cardBorder}`,
            fontFamily: tokens.bodyFont,
          }}
        />
        <p style={{ color: tokens.muted, fontSize: 11 }} className="mt-1">{text.length} chars (min 10)</p>
      </div>

      {/* First name */}
      <div>
        <label className="block text-sm font-medium mb-1.5" style={{ color: tokens.text }}>
          Your first name *
        </label>
        <input
          type="text"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          placeholder="e.g. Jane"
          required
          className="w-full h-10 rounded-lg px-3 text-sm border focus:outline-none transition-all"
          style={{
            backgroundColor: tokens.card,
            color: tokens.text,
            border: `1px solid ${tokens.cardBorder}`,
            fontFamily: tokens.bodyFont,
          }}
        />
      </div>

      <button
        type="submit"
        disabled={loading || rating === 0}
        className="w-full py-3.5 font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed"
        style={{
          backgroundColor: tokens.accent,
          color: tokens.btnText,
          borderRadius: tokens.borderRadius,
          fontSize: 15,
          fontFamily: tokens.bodyFont,
        }}
      >
        {loading ? 'Submitting...' : 'Submit review'}
      </button>
    </form>
  )
}
