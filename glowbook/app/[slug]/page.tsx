import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import { createAdminClient } from '@/lib/supabase'
import { MiniSitePage } from '@/components/templates/MiniSitePage'
import { Business, Service, Review } from '@/types'

interface Props {
  params: { slug: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const supabase = createAdminClient()
  const { data } = await supabase
    .from('businesses')
    .select('name, bio, logo_url')
    .eq('slug', params.slug)
    .eq('is_published', true)
    .single()

  if (!data) return { title: 'Not Found' }

  return {
    title: data.name,
    description: data.bio || `Book an appointment with ${data.name}`,
    openGraph: {
      title: data.name,
      description: data.bio || `Book an appointment with ${data.name}`,
      images: data.logo_url ? [data.logo_url] : [],
    },
  }
}

export default async function SlugPage({ params }: Props) {
  const supabase = createAdminClient()

  const [businessRes, servicesRes, reviewsRes] = await Promise.all([
    supabase
      .from('businesses')
      .select('*')
      .eq('slug', params.slug)
      .eq('is_published', true)
      .single(),
    supabase
      .from('services')
      .select('*')
      .eq('is_visible', true)
      .order('sort_order'),
    supabase
      .from('reviews')
      .select('*')
      .eq('status', 'approved')
      .order('created_at', { ascending: false }),
  ])

  if (businessRes.error || !businessRes.data) {
    notFound()
  }

  const business = businessRes.data as Business
  const allServices = (servicesRes.data || []) as Service[]
  const allReviews = (reviewsRes.data || []) as Review[]

  const services = allServices.filter((s) => s.business_id === business.id)
  const reviews = allReviews.filter((r) => r.business_id === business.id)

  return <MiniSitePage business={business} services={services} reviews={reviews} />
}
