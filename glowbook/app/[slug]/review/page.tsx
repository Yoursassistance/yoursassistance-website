import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import { createAdminClient } from '@/lib/supabase'
import { Business } from '@/types'
import { getTemplateTokens } from '@/lib/templates'
import { ReviewForm } from '@/components/review/ReviewForm'

interface Props {
  params: { slug: string }
  searchParams: { name?: string; booking_id?: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: `Leave a review` }
}

export default async function ReviewPage({ params, searchParams }: Props) {
  const supabase = createAdminClient()
  const { data, error } = await supabase
    .from('businesses')
    .select('*')
    .eq('slug', params.slug)
    .eq('is_published', true)
    .single()

  if (error || !data) notFound()

  const business = data as Business
  const tokens = getTemplateTokens(business.template, business.accent_color_override)

  return (
    <div style={{ minHeight: '100vh', backgroundColor: tokens.bg }}>
      <div className="max-w-md mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-8">
          <div
            className="w-14 h-14 rounded-full mx-auto mb-4 flex items-center justify-center overflow-hidden"
            style={{ backgroundColor: tokens.accent + '20' }}
          >
            {business.logo_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={business.logo_url} alt={business.name} className="w-full h-full object-cover" />
            ) : (
              <span style={{ fontSize: 24, color: tokens.accent, fontFamily: tokens.headingFont }}>
                {business.name.charAt(0)}
              </span>
            )}
          </div>
          <h1 style={{ fontFamily: tokens.headingFont, color: tokens.text, fontSize: 24, fontWeight: 700 }} className="mb-1">
            Leave a review
          </h1>
          <p style={{ color: tokens.muted, fontSize: 14 }}>
            How was your experience at {business.name}?
          </p>
        </div>

        <ReviewForm
          businessId={business.id}
          businessSlug={params.slug}
          prefillName={searchParams.name || ''}
          bookingId={searchParams.booking_id || null}
          tokens={tokens}
        />
      </div>
    </div>
  )
}
