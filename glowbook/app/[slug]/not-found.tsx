import Link from 'next/link'

export default function SlugNotFound() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center">
      <h1 className="text-4xl font-bold text-black mb-3">Page not found</h1>
      <p className="text-neutral-500 text-lg mb-8">
        This booking page doesn&apos;t exist or hasn&apos;t been published yet.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 bg-black text-white font-semibold px-6 py-3 rounded-xl hover:bg-neutral-800 transition-colors"
      >
        Go to GlowBook
      </Link>
    </div>
  )
}
