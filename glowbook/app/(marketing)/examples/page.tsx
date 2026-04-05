import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const DEMO_SITES = [
  {
    slug: 'ava-monroe',
    name: 'Ava Monroe',
    type: 'Hair & Colour Studio',
    location: 'Knightsbridge, London',
    template: 'Luxe',
    templateColor: '#C9A96E',
    templateBg: '#0D0D0D',
  },
  {
    slug: 'jess-beauty',
    name: 'Jess Beauty',
    type: 'Lash & Brow Artist',
    location: 'Shoreditch, London',
    template: 'Soft Glow',
    templateColor: '#D4857A',
    templateBg: '#FDF6F0',
  },
  {
    slug: 'studio-noir',
    name: 'Studio Noir',
    type: 'Barbershop',
    location: 'Hackney, London',
    template: 'Bold Studio',
    templateColor: '#FF5733',
    templateBg: '#0A0A0A',
  },
]

export default function ExamplesPage() {
  return (
    <div className="min-h-screen bg-white py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <Link href="/" className="text-sm text-neutral-500 hover:text-black mb-6 inline-block">← Back to home</Link>
          <h1 className="text-4xl font-bold text-black mb-4">Example booking pages</h1>
          <p className="text-neutral-500 text-lg">See what GlowBook looks like for real beauty businesses.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {DEMO_SITES.map((site) => (
            <div key={site.slug} className="rounded-2xl overflow-hidden border border-neutral-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="aspect-[4/3] flex items-center justify-center p-6" style={{ backgroundColor: site.templateBg }}>
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full mx-auto mb-3" style={{ backgroundColor: site.templateColor, opacity: 0.8 }} />
                  <p className="font-semibold text-sm" style={{ color: site.templateColor, fontFamily: site.template === 'Bold Studio' ? 'sans-serif' : 'serif' }}>{site.name}</p>
                  <p className="text-xs mt-1" style={{ color: site.templateColor, opacity: 0.6 }}>{site.type}</p>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-black mb-1">{site.name}</h3>
                <p className="text-sm text-neutral-500 mb-1">{site.type}</p>
                <p className="text-xs text-neutral-400 mb-4">{site.location}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium px-2 py-1 rounded-full" style={{ backgroundColor: `${site.templateColor}20`, color: site.templateColor }}>
                    {site.template}
                  </span>
                  <Link
                    href={`/${site.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-medium text-black hover:text-neutral-600 transition-colors"
                  >
                    View page <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-16">
          <p className="text-neutral-500 mb-6">Ready to create yours?</p>
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 bg-black text-white font-semibold px-6 py-3 rounded-xl hover:bg-neutral-800 transition-colors"
          >
            Get started free <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  )
}
