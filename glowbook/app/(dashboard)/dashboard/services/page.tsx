import { createServerSupabaseClient } from '@/lib/supabase'
import { Metadata } from 'next'
import { ServicesClient } from '@/components/dashboard/ServicesClient'
import { Service } from '@/types'

export const metadata: Metadata = { title: 'Services' }

export default async function ServicesPage() {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: business } = await supabase
    .from('businesses')
    .select('id')
    .eq('owner_id', user!.id)
    .single()

  if (!business) return null

  const { data: services } = await supabase
    .from('services')
    .select('*')
    .eq('business_id', business.id)
    .order('sort_order')

  return <ServicesClient businessId={business.id} services={(services || []) as Service[]} />
}
