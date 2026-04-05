import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center">
      <p className="text-6xl font-bold text-black mb-4">404</p>
      <h1 className="text-2xl font-semibold text-black mb-3">Page not found</h1>
      <p className="text-neutral-500 mb-8">The page you&apos;re looking for doesn&apos;t exist.</p>
      <Link
        href="/"
        className="bg-black text-white font-semibold px-6 py-3 rounded-xl hover:bg-neutral-800 transition-colors"
      >
        Back to home
      </Link>
    </div>
  )
}
