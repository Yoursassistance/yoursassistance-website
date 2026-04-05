'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, CalendarDays, Scissors, Star, Pencil, Settings, ExternalLink } from 'lucide-react'
import { cn } from '@/lib/utils'

const NAV_ITEMS = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { href: '/dashboard/bookings', label: 'Bookings', icon: CalendarDays },
  { href: '/dashboard/services', label: 'Services', icon: Scissors },
  { href: '/dashboard/reviews', label: 'Reviews', icon: Star },
  { href: '/dashboard/editor', label: 'Edit page', icon: Pencil },
  { href: '/dashboard/settings', label: 'Settings', icon: Settings },
]

interface Props {
  businessSlug: string
  businessName: string
}

export function DashboardNav({ businessSlug, businessName }: Props) {
  const pathname = usePathname()

  return (
    <>
      {/* Top bar */}
      <header className="bg-white border-b border-neutral-200 px-4 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link href="/dashboard" className="text-lg font-bold text-black tracking-tight">
            Glow<span className="text-rose-500">Book</span>
          </Link>
          <div className="flex items-center gap-3">
            <span className="text-sm text-neutral-500 hidden sm:block">{businessName}</span>
            <Link
              href={`/${businessSlug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-black text-white hover:bg-neutral-800 transition-colors"
            >
              View page <ExternalLink size={12} />
            </Link>
          </div>
        </div>
      </header>

      {/* Side nav (desktop) + Bottom nav (mobile) */}
      {/* Mobile bottom nav */}
      <nav className="sm:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-200 z-40">
        <div className="flex">
          {NAV_ITEMS.slice(0, 5).map((item) => {
            const Icon = item.icon
            const active = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex-1 flex flex-col items-center gap-0.5 py-2 text-xs font-medium transition-colors',
                  active ? 'text-black' : 'text-neutral-400'
                )}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </div>
      </nav>
    </>
  )
}
