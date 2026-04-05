import { redirect } from 'next/navigation'
import { createServerSupabaseClient } from '@/lib/supabase'
import { DashboardNav } from '@/components/dashboard/DashboardNav'

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  // Check if they have a business
  const { data: business } = await supabase
    .from('businesses')
    .select('id, slug, name')
    .eq('owner_id', user.id)
    .single()

  if (!business) redirect('/onboarding')

  return (
    <div className="min-h-screen bg-neutral-50">
      <DashboardNav businessSlug={business.slug} businessName={business.name} />
      <main className="max-w-5xl mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  )
}
