'use client'

import { useState } from 'react'
import { MapPin, Clock, Instagram, Music2, MessageCircle, Star, ChevronDown, ChevronUp } from 'lucide-react'
import { Business, Service, Review, TemplateType, BusinessHours } from '@/types'
import { getTemplateTokens } from '@/lib/templates'
import { formatCurrency, formatDuration, formatDateShort, DAY_NAMES, DAY_LABELS } from '@/lib/utils'

interface PreviewBusiness {
  name: string
  bio: string
  location: string
  logoUrl: string | null
  hours: BusinessHours
  socialInstagram: string
  socialTiktok: string
  socialWhatsapp: string
  template: TemplateType
  accentColorOverride: string | null
}

interface Props {
  business: PreviewBusiness | Business
  services: Service[]
  reviews: Review[]
  onBookService?: (service: Service) => void
  onBookNow?: () => void
}

function normalise(b: PreviewBusiness | Business): PreviewBusiness {
  if ('logo_url' in b) {
    return {
      name: b.name,
      bio: b.bio,
      location: b.location,
      logoUrl: b.logo_url,
      hours: b.hours,
      socialInstagram: b.social_instagram ?? '',
      socialTiktok: b.social_tiktok ?? '',
      socialWhatsapp: b.social_whatsapp ?? '',
      template: b.template,
      accentColorOverride: b.accent_color_override,
    }
  }
  return b as PreviewBusiness
}

export function MiniSitePreview({ business: rawBusiness, services, reviews, onBookService, onBookNow }: Props) {
  const business = normalise(rawBusiness)
  const tokens = getTemplateTokens(business.template, business.accentColorOverride)
  const [hoursOpen, setHoursOpen] = useState(false)

  const approvedReviews = reviews.filter((r) => r.status === 'approved')
  const avgRating = approvedReviews.length
    ? approvedReviews.reduce((sum, r) => sum + r.rating, 0) / approvedReviews.length
    : 0

  const headingStyle = {
    fontFamily: tokens.headingFont,
  }
  const bodyStyle = {
    fontFamily: tokens.bodyFont,
  }

  return (
    <div
      style={{ backgroundColor: tokens.bg, color: tokens.text, fontFamily: tokens.bodyFont, minHeight: '100%' }}
    >
      {/* Header section */}
      <div className="px-5 pt-8 pb-6 text-center">
        {/* Avatar */}
        <div
          className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center overflow-hidden"
          style={{ backgroundColor: tokens.accent + '30', border: `2px solid ${tokens.accent}40` }}
        >
          {business.logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={business.logoUrl} alt={business.name} className="w-full h-full object-cover" />
          ) : (
            <span style={{ fontSize: 32, fontFamily: tokens.headingFont, color: tokens.accent }}>
              {business.name.charAt(0)}
            </span>
          )}
        </div>

        {/* Business name */}
        <h1
          style={{ ...headingStyle, color: tokens.text, fontSize: 24, fontWeight: 700, lineHeight: 1.2 }}
          className="mb-2"
        >
          {business.name || 'Your Business Name'}
        </h1>

        {/* Bio */}
        {business.bio && (
          <p style={{ color: tokens.muted, fontSize: 13, lineHeight: 1.6 }} className="mb-3 max-w-xs mx-auto">
            {business.bio}
          </p>
        )}

        {/* Location */}
        {business.location && (
          <div className="flex items-center justify-center gap-1.5 mb-2">
            <MapPin size={12} style={{ color: tokens.muted }} />
            <span style={{ color: tokens.muted, fontSize: 12 }}>{business.location}</span>
          </div>
        )}

        {/* Hours toggle */}
        {business.hours && (
          <button
            onClick={() => setHoursOpen(!hoursOpen)}
            className="flex items-center justify-center gap-1.5 mx-auto mt-2"
          >
            <Clock size={12} style={{ color: tokens.accent }} />
            <span style={{ color: tokens.accent, fontSize: 12 }}>Hours</span>
            {hoursOpen ? <ChevronUp size={12} style={{ color: tokens.accent }} /> : <ChevronDown size={12} style={{ color: tokens.accent }} />}
          </button>
        )}
        {hoursOpen && (
          <div
            className="mt-3 rounded-xl p-3 text-left mx-auto max-w-[200px]"
            style={{ backgroundColor: tokens.card, border: `1px solid ${tokens.cardBorder}` }}
          >
            {DAY_NAMES.map((day) => {
              const h = business.hours[day as keyof BusinessHours] as { open: boolean; from: string; to: string } | undefined
              return (
                <div key={day} className="flex justify-between py-0.5" style={bodyStyle}>
                  <span style={{ color: tokens.muted, fontSize: 11 }}>{DAY_LABELS[day]}</span>
                  <span style={{ color: tokens.text, fontSize: 11 }}>
                    {h?.open ? `${h.from} – ${h.to}` : 'Closed'}
                  </span>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Services section */}
      <div className="px-4 pb-6">
        <p
          style={{ color: tokens.muted, fontSize: 11, letterSpacing: '0.1em', fontWeight: 600 }}
          className="uppercase mb-3"
        >
          Services
        </p>
        <div className="flex flex-col gap-3">
          {services.filter((s) => s.is_visible).map((service) => (
            <button
              key={service.id}
              onClick={() => onBookService?.(service)}
              className="w-full text-left rounded-xl p-4 transition-all hover:opacity-90 active:scale-[0.99]"
              style={{
                backgroundColor: tokens.card,
                border: `1px solid ${tokens.cardBorder}`,
                borderRadius: tokens.borderRadius,
              }}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <p style={{ color: tokens.text, fontSize: 15, fontWeight: 600 }}>{service.name}</p>
                  <p style={{ color: tokens.muted, fontSize: 12, marginTop: 2 }}>
                    {formatDuration(service.duration_minutes)}
                    {service.deposit_cents ? ` · Deposit: ${formatCurrency(service.deposit_cents, service.currency)}` : ''}
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <p style={{ color: tokens.accent, fontSize: 16, fontWeight: 700 }}>
                    {formatCurrency(service.price_cents, service.currency)}
                  </p>
                </div>
              </div>
            </button>
          ))}
          {services.length === 0 && (
            <div
              className="rounded-xl p-6 text-center"
              style={{ backgroundColor: tokens.card, border: `1px solid ${tokens.cardBorder}` }}
            >
              <p style={{ color: tokens.muted, fontSize: 13 }}>No services listed yet.</p>
            </div>
          )}
        </div>
      </div>

      {/* Reviews section */}
      {approvedReviews.length > 0 && (
        <div className="px-4 pb-6">
          <div className="flex items-center gap-2 mb-3">
            <p
              style={{ color: tokens.muted, fontSize: 11, letterSpacing: '0.1em', fontWeight: 600 }}
              className="uppercase"
            >
              Reviews
            </p>
            <div className="flex items-center gap-1">
              <Star size={11} style={{ fill: tokens.accent, color: tokens.accent }} />
              <span style={{ color: tokens.accent, fontSize: 12, fontWeight: 600 }}>
                {avgRating.toFixed(1)}
              </span>
              <span style={{ color: tokens.muted, fontSize: 11 }}>({approvedReviews.length})</span>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            {approvedReviews.slice(0, 3).map((review) => (
              <div
                key={review.id}
                className="rounded-xl p-4"
                style={{
                  backgroundColor: tokens.card,
                  border: `1px solid ${tokens.cardBorder}`,
                  borderRadius: tokens.borderRadius,
                }}
              >
                <div className="flex items-center gap-1 mb-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={11}
                      style={{
                        fill: i < review.rating ? tokens.accent : 'transparent',
                        color: i < review.rating ? tokens.accent : tokens.muted,
                      }}
                    />
                  ))}
                </div>
                <p style={{ color: tokens.text, fontSize: 13, lineHeight: 1.5 }}>&ldquo;{review.text}&rdquo;</p>
                <p style={{ color: tokens.muted, fontSize: 11, marginTop: 6 }}>
                  {review.client_first_name} · {formatDateShort(review.created_at)}
                </p>
                {review.owner_reply && (
                  <div className="mt-3 pt-3" style={{ borderTop: `1px solid ${tokens.cardBorder}` }}>
                    <p style={{ color: tokens.muted, fontSize: 11, fontWeight: 600, marginBottom: 4 }}>Owner reply:</p>
                    <p style={{ color: tokens.muted, fontSize: 12 }}>{review.owner_reply}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Social links */}
      {(business.socialInstagram || business.socialTiktok || business.socialWhatsapp) && (
        <div className="flex items-center justify-center gap-4 py-4 px-4">
          {business.socialInstagram && (
            <a
              href={`https://instagram.com/${business.socialInstagram.replace('@', '')}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: tokens.muted }}
              className="hover:opacity-70 transition-opacity"
            >
              <Instagram size={18} />
            </a>
          )}
          {business.socialTiktok && (
            <a
              href={`https://tiktok.com/${business.socialTiktok.replace('@', '')}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: tokens.muted }}
              className="hover:opacity-70 transition-opacity"
            >
              <Music2 size={18} />
            </a>
          )}
          {business.socialWhatsapp && (
            <a
              href={`https://wa.me/${business.socialWhatsapp.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: tokens.muted }}
              className="hover:opacity-70 transition-opacity"
            >
              <MessageCircle size={18} />
            </a>
          )}
        </div>
      )}

      {/* Powered by */}
      <div className="text-center pb-8 pt-2">
        <p style={{ color: tokens.muted, fontSize: 11 }}>
          Powered by{' '}
          <span style={{ fontWeight: 600 }}>GlowBook</span>
        </p>
      </div>

      {/* Sticky Book Now CTA */}
      {onBookNow && (
        <div
          className="sticky bottom-0 left-0 right-0 px-4 py-3"
          style={{ backgroundColor: tokens.bg, borderTop: `1px solid ${tokens.cardBorder}` }}
        >
          <button
            onClick={onBookNow}
            className="w-full py-3.5 font-semibold transition-opacity hover:opacity-90"
            style={{
              backgroundColor: tokens.accent,
              color: tokens.btnText,
              borderRadius: tokens.borderRadius,
              fontSize: 15,
              fontFamily: tokens.bodyFont,
            }}
          >
            Book Now
          </button>
        </div>
      )}
    </div>
  )
}
