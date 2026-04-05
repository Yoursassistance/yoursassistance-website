import { createServerSupabaseClient } from '@/lib/supabase'
import { Metadata } from 'next'
import { EditorClient } from '@/components/dashboard/EditorClient'
import { Business, Service } from '@/types'

export const metadata: Metadata = { title: 'Edit your page' }

export default async function EditorPage() {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: business } = await supabase
    .from('businesses')
    .select('*')
    .eq('owner_id', user!.id)
    .single()

  if (!business) return null

  const { data: services } = await supabase
    .from('services')
    .select('*')
    .eq('business_id', business.id)
    .order('sort_order')

  return <EditorClient business={business as Business} services={(services || []) as Service[]} />
}
