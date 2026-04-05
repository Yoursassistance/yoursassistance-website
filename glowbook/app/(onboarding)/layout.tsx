import Link from 'next/link'

export default function OnboardingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-neutral-50">
      <header className="flex items-center justify-center py-6 px-4 border-b border-neutral-200 bg-white">
        <Link href="/" className="text-xl font-bold text-black tracking-tight">
          Glow<span className="text-rose-500">Book</span>
        </Link>
      </header>
      <main>{children}</main>
    </div>
  )
}
