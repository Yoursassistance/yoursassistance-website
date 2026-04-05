import { createServerSupabaseClient } from '@/lib/supabase'
import { Metadata } from 'next'
import { ReviewsClient } from '@/components/dashboard/ReviewsClient'
import { Review } from '@/types'

export const metadata: Metadata = { title: 'Reviews' }

export default async function ReviewsPage() {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: business } = await supabase
    .from('businesses')
    .select('id')
    .eq('owner_id', user!.id)
    .single()

  if (!business) return null

  const { data: reviews } = await supabase
    .from('reviews')
    .select('*')
    .eq('business_id', business.id)
    .order('created_at', { ascending: false })

  return <ReviewsClient reviews={(reviews || []) as Review[]} />
}
