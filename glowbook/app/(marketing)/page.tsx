import Link from 'next/link'
import { ArrowRight, Star, Zap, Globe, Smartphone } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-6xl mx-auto">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold text-black tracking-tight">
            Glow<span className="text-rose-500">Book</span>
          </span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm text-neutral-600 hover:text-black transition-colors">
            Sign in
          </Link>
          <Link
            href="/signup"
            className="bg-black text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-neutral-800 transition-colors"
          >
            Get started free
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-6 pt-16 pb-24 max-w-6xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-rose-50 text-rose-600 text-xs font-medium px-3 py-1.5 rounded-full mb-6">
          <Zap size={12} />
          Launch your booking page in under 3 minutes
        </div>
        <h1 className="text-5xl sm:text-6xl font-bold text-black leading-tight mb-6 max-w-3xl mx-auto">
          Your beauty business,
          <br />
          <span className="text-rose-500">instantly bookable.</span>
        </h1>
        <p className="text-xl text-neutral-500 max-w-xl mx-auto mb-10">
          Create a stunning booking mini-site for your salon, spa, or studio.
          Share it as your link-in-bio and get booked 24/7.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 bg-black text-white font-semibold px-8 py-4 rounded-xl hover:bg-neutral-800 transition-colors text-lg"
          >
            Create your page — it&apos;s free
            <ArrowRight size={20} />
          </Link>
          <Link
            href="/examples"
            className="text-sm text-neutral-500 hover:text-black transition-colors px-4 py-4"
          >
            See examples →
          </Link>
        </div>
        <p className="text-xs text-neutral-400 mt-4">No credit card required · Setup in minutes</p>
      </section>

      {/* Template previews */}
      <section className="bg-neutral-50 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-neutral-400 mb-4">
            Choose your style
          </p>
          <h2 className="text-3xl font-bold text-center text-black mb-12">
            4 premium templates, built for beauty
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: 'Luxe', bg: '#0D0D0D', accent: '#C9A96E', text: '#F5F0E8', font: 'serif' },
              { name: 'Soft Glow', bg: '#FDF6F0', accent: '#D4857A', text: '#2C1810', font: 'serif' },
              { name: 'Bold Studio', bg: '#0A0A0A', accent: '#FF5733', text: '#FFFFFF', font: 'sans-serif' },
              { name: 'Serene', bg: '#F7F5F0', accent: '#7A9E7E', text: '#2D3A2E', font: 'serif' },
            ].map((t) => (
              <div
                key={t.name}
                className="rounded-2xl overflow-hidden shadow-sm border border-neutral-200 aspect-[3/4] flex flex-col"
                style={{ backgroundColor: t.bg }}
              >
                <div className="flex-1 p-4 flex flex-col gap-3">
                  <div className="w-12 h-12 rounded-full mx-auto" style={{ backgroundColor: t.accent, opacity: 0.8 }} />
                  <div className="text-center">
                    <div className="h-2 rounded-full w-3/4 mx-auto mb-1.5" style={{ backgroundColor: t.text, opacity: 0.6 }} />
                    <div className="h-1.5 rounded-full w-1/2 mx-auto" style={{ backgroundColor: t.text, opacity: 0.3 }} />
                  </div>
                  {[1, 2].map((i) => (
                    <div key={i} className="rounded-lg p-2.5" style={{ backgroundColor: t.accent, opacity: 0.15, border: `1px solid ${t.accent}30` }}>
                      <div className="h-1.5 rounded w-2/3 mb-1" style={{ backgroundColor: t.text, opacity: 0.5 }} />
                      <div className="h-1 rounded w-1/3" style={{ backgroundColor: t.text, opacity: 0.3 }} />
                    </div>
                  ))}
                </div>
                <div className="p-3">
                  <div className="rounded-lg py-2 text-center text-xs font-semibold" style={{ backgroundColor: t.accent, color: t.name === 'Soft Glow' ? '#fff' : t.name === 'Serene' ? '#fff' : t.text }}>
                    Book Now
                  </div>
                </div>
                <div className="px-3 pb-3">
                  <p className="text-center text-xs font-medium" style={{ color: t.accent, fontFamily: t.font }}>{t.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-black mb-16">
            Everything you need to get booked
          </h2>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                icon: <Smartphone size={24} />,
                title: 'Mobile-first design',
                desc: 'Your clients find you on Instagram. Your booking page looks flawless on their phone.',
              },
              {
                icon: <Globe size={24} />,
                title: 'Your own link',
                desc: 'Get a beautiful URL like glowbook.io/avamonroe you can share anywhere.',
              },
              {
                icon: <Star size={24} />,
                title: 'Reviews & trust',
                desc: 'Collect and showcase reviews. Verified bookings only — no fake reviews.',
              },
            ].map((f) => (
              <div key={f.title} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-neutral-100 rounded-xl mb-4 text-black">
                  {f.icon}
                </div>
                <h3 className="font-semibold text-black mb-2">{f.title}</h3>
                <p className="text-sm text-neutral-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section className="bg-black py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Trusted by beauty professionals
          </h2>
          <p className="text-neutral-400 mb-12">Join thousands of salons and studios growing with GlowBook</p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Ava Monroe', type: 'Hair Colourist', quote: 'I launched my page in 4 minutes. That week I had 6 new bookings from Instagram alone.' },
              { name: 'Jess Beauty', type: 'Lash & Brow Artist', quote: 'My clients love how easy it is to book. The page looks so professional.' },
              { name: 'Studio Noir', type: 'Barbershop', quote: 'Exactly what I needed — clean, simple, and it actually converts visitors into bookings.' },
            ].map((r) => (
              <div key={r.name} className="bg-neutral-900 rounded-2xl p-6 text-left">
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={12} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-neutral-300 text-sm leading-relaxed mb-4">&ldquo;{r.quote}&rdquo;</p>
                <div>
                  <p className="text-white font-medium text-sm">{r.name}</p>
                  <p className="text-neutral-500 text-xs">{r.type}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 text-center">
        <h2 className="text-4xl font-bold text-black mb-4">
          Ready to get more bookings?
        </h2>
        <p className="text-neutral-500 mb-8 text-lg">
          Create your free GlowBook page today.
        </p>
        <Link
          href="/signup"
          className="inline-flex items-center gap-2 bg-rose-500 text-white font-semibold px-8 py-4 rounded-xl hover:bg-rose-600 transition-colors text-lg"
        >
          Get started — it&apos;s free
          <ArrowRight size={20} />
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-100 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-neutral-400">
          <span className="font-semibold text-black">
            Glow<span className="text-rose-500">Book</span>
          </span>
          <span>© 2025 GlowBook. All rights reserved.</span>
        </div>
      </footer>
    </div>
  )
}
