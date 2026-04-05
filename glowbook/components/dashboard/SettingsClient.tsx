'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase'
import { toast } from 'sonner'
import { Globe } from 'lucide-react'

interface Props {
  email: string
  userId: string
}

export function SettingsClient({ email, userId }: Props) {
  const router = useRouter()
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [saving, setSaving] = useState(false)

  async function handleChangePassword(e: React.FormEvent) {
    e.preventDefault()
    if (newPassword !== confirmPassword) { toast.error('Passwords do not match'); return }
    if (newPassword.length < 8) { toast.error('Password must be at least 8 characters'); return }
    setSaving(true)
    const supabase = createClient()
    const { error } = await supabase.auth.updateUser({ password: newPassword })
    if (error) { toast.error(error.message) } else { toast.success('Password updated'); setNewPassword(''); setConfirmPassword('') }
    setSaving(false)
  }

  async function handleSignOut() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/')
  }

  async function handleDeleteAccount() {
    if (!confirm('Are you sure you want to delete your account? This cannot be undone.')) return
    if (!confirm('This will permanently delete your booking page and all data. Continue?')) return
    const res = await fetch(`/api/account`, { method: 'DELETE' })
    if (res.ok) {
      const supabase = createClient()
      await supabase.auth.signOut()
      router.push('/')
      toast.success('Account deleted')
    } else {
      toast.error('Failed to delete account')
    }
  }

  return (
    <div className="pb-20 sm:pb-0 max-w-lg">
      <h1 className="text-2xl font-bold text-black mb-8">Settings</h1>

      {/* Account info */}
      <div className="bg-white rounded-2xl border border-neutral-200 p-5 mb-5">
        <h2 className="font-semibold text-black mb-3">Account</h2>
        <div>
          <p className="text-xs font-medium text-neutral-500 mb-1">Email address</p>
          <p className="text-sm text-black">{email}</p>
        </div>
      </div>

      {/* Change password */}
      <div className="bg-white rounded-2xl border border-neutral-200 p-5 mb-5">
        <h2 className="font-semibold text-black mb-4">Change password</h2>
        <form onSubmit={handleChangePassword} className="flex flex-col gap-3">
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="New password"
            minLength={8}
            className="h-10 w-full rounded-lg border border-neutral-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-black"
          />
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm new password"
            className="h-10 w-full rounded-lg border border-neutral-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-black"
          />
          <button type="submit" disabled={saving || !newPassword} className="h-10 bg-black text-white text-sm font-medium rounded-lg hover:bg-neutral-800 disabled:opacity-40">
            {saving ? 'Updating...' : 'Update password'}
          </button>
        </form>
      </div>

      {/* Custom domain placeholder */}
      <div className="bg-white rounded-2xl border border-neutral-200 p-5 mb-5">
        <div className="flex items-center gap-2 mb-2">
          <Globe size={16} className="text-neutral-400" />
          <h2 className="font-semibold text-black">Custom domain</h2>
          <span className="text-xs bg-neutral-100 text-neutral-500 px-2 py-0.5 rounded-full">Coming soon</span>
        </div>
        <p className="text-sm text-neutral-500">
          Connect your own domain (e.g. bookings.yoursalon.com) to your GlowBook page. Available in a future update.
        </p>
      </div>

      {/* Sign out */}
      <div className="bg-white rounded-2xl border border-neutral-200 p-5 mb-5">
        <h2 className="font-semibold text-black mb-3">Session</h2>
        <button onClick={handleSignOut} className="text-sm font-medium text-black hover:underline">
          Sign out
        </button>
      </div>

      {/* Danger zone */}
      <div className="bg-white rounded-2xl border border-red-200 p-5">
        <h2 className="font-semibold text-red-600 mb-2">Danger zone</h2>
        <p className="text-sm text-neutral-500 mb-4">
          Deleting your account will permanently remove your booking page, all services, bookings, and reviews.
        </p>
        <button
          onClick={handleDeleteAccount}
          className="text-sm font-medium text-red-600 hover:text-red-700 hover:underline"
        >
          Delete my account
        </button>
      </div>
    </div>
  )
}
