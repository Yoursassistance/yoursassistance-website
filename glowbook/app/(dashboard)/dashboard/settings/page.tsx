import { createServerSupabaseClient } from '@/lib/supabase'
import { Metadata } from 'next'
import { SettingsClient } from '@/components/dashboard/SettingsClient'

export const metadata: Metadata = { title: 'Settings' }

export default async function SettingsPage() {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()

  return <SettingsClient email={user?.email || ''} userId={user?.id || ''} />
}
