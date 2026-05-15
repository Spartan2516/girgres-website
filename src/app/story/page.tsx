import Link from 'next/link';

export const metadata = {
  title: 'Our Name. Our Roots. | Girgres',
  description: 'The story behind the name Girgres — inspired by the land, the legacy, and the values we carry with pride.',
};

export default function StoryPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-28 md:pt-44 pb-14 md:pb-24 px-6 overflow-hidden"
        style={{ background: '#0E0E0D' }}
      >
        {/* Vertical grid lines */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          {[...Array(8)].map((_, i) => (
            <div key={i} className="absolute top-0 bottom-0 w-px" style={{ left: `${12.5 * i}%`, background: 'rgba(201,168,112,0.04)' }} />
          ))}
        </div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-72 pointer-events-none" style={{ background: 'radial-gradient(ellipse at top, rgba(201,168,112,0.09) 0%, transparent 70%)' }} />

        <div className="relative max-w-2xl mx-auto text-center">
          <p className="text-xs tracking-[0.3em] uppercase mb-5" style={{ color: '#C9A870', fontFamily: 'Inter, sans-serif' }}>
            Girgres
          </p>
          <h1 className="text-5xl md:text-6xl font-light leading-tight mb-6" style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', color: '#FAFAF8' }}>
            Our Name.<br />Our Roots.
          </h1>
          <div className="w-16 h-px mx-auto" style={{ background: '#C9A870' }} />
        </div>
      </section>

      {/* Body */}
      <section className="py-24 px-6" style={{ background: '#FAFAF8' }}>
        <div className="max-w-2xl mx-auto">

          {/* Intro */}
          <div className="mb-20 text-center">
            <h2 className="text-2xl md:text-3xl font-light mb-5" style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', color: '#1C1C1A' }}>
              Why the Name GIRGRES?
            </h2>
            <p className="text-base leading-relaxed" style={{ color: '#4A4A48', fontFamily: 'Inter, sans-serif' }}>
              The name Girgres is inspired by the land, the legacy, and the values we carry with pride.
            </p>
          </div>

          {/* GIR section */}
          <div className="mb-20">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-px" style={{ background: '#C9A870' }} />
              <h3 className="text-3xl font-light tracking-wide" style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', color: '#1C1C1A' }}>
                GIR
              </h3>
              <div className="flex-1 h-px" style={{ background: '#E5E2DC' }} />
            </div>
            <p className="text-xs tracking-widest uppercase mb-5" style={{ color: '#C9A870', fontFamily: 'Inter, sans-serif' }}>
              Inspired by Girnar, Gujarat
            </p>
            <p className="text-base leading-relaxed mb-5" style={{ color: '#4A4A48', fontFamily: 'Inter, sans-serif' }}>
              Girgres begins with <strong style={{ color: '#1C1C1A', fontWeight: 500 }}>GIR</strong>, a tribute to Girnar, the sacred mountain range of Gujarat. Known for its ancient spiritual energy, Girnar is a symbol of strength, wisdom, and resilience. It is also home to the Asiatic lion, a proud and rare guardian of the land — fearless, powerful, and majestic.
            </p>
            <p className="text-base leading-relaxed mb-8" style={{ color: '#4A4A48', fontFamily: 'Inter, sans-serif' }}>
              From this region also comes the Gir cow, renowned for producing pure, nourishing A2 milk. The cow represents nurturing care, purity, and consistency.
            </p>
            {/* Two pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6" style={{ background: '#F2EFE9', borderLeft: '2px solid #C9A870' }}>
                <p className="text-xs tracking-widest uppercase mb-3" style={{ color: '#C9A870', fontFamily: 'Inter, sans-serif' }}>The Lion</p>
                <p className="text-sm leading-relaxed" style={{ color: '#4A4A48', fontFamily: 'Inter, sans-serif' }}>
                  Just like the lion, we lead with courage and strength.
                </p>
              </div>
              <div className="p-6" style={{ background: '#F2EFE9', borderLeft: '2px solid #C9A870' }}>
                <p className="text-xs tracking-widest uppercase mb-3" style={{ color: '#C9A870', fontFamily: 'Inter, sans-serif' }}>The Gir Cow</p>
                <p className="text-sm leading-relaxed" style={{ color: '#4A4A48', fontFamily: 'Inter, sans-serif' }}>
                  Just like the cow, we provide quality, support, and long-lasting value.
                </p>
              </div>
            </div>
          </div>

          {/* GRES section */}
          <div className="mb-20">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-px" style={{ background: '#C9A870' }} />
              <h3 className="text-3xl font-light tracking-wide" style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', color: '#1C1C1A' }}>
                GRES
              </h3>
              <div className="flex-1 h-px" style={{ background: '#E5E2DC' }} />
            </div>
            <p className="text-xs tracking-widest uppercase mb-5" style={{ color: '#C9A870', fontFamily: 'Inter, sans-serif' }}>
              The Language of Stone
            </p>
            <p className="text-base leading-relaxed mb-5" style={{ color: '#4A4A48', fontFamily: 'Inter, sans-serif' }}>
              <strong style={{ color: '#1C1C1A', fontWeight: 500 }}>GRES</strong> is a word used globally to describe porcelain stoneware — a material known for durability, beauty, and performance.
            </p>
            <p className="text-base leading-relaxed" style={{ color: '#4A4A48', fontFamily: 'Inter, sans-serif' }}>
              When you see "Girgres," you see the perfect balance between heritage and innovation, power and elegance, India and the world.
            </p>
          </div>

          {/* Together section */}
          <div className="mb-20">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-px" style={{ background: '#C9A870' }} />
              <h3 className="text-3xl font-light tracking-wide" style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', color: '#1C1C1A' }}>
                Together: GIRGRES
              </h3>
              <div className="flex-1 h-px" style={{ background: '#E5E2DC' }} />
            </div>
            <p className="text-base leading-relaxed mb-8" style={{ color: '#4A4A48', fontFamily: 'Inter, sans-serif' }}>
              Girgres represents our promise:
            </p>
            <ul className="space-y-4 mb-10">
              {[
                'To protect your trust, like a lion.',
                'To serve your needs, like the Gir cow.',
                'To build with strength, like the stone.',
                'And to design for the future, rooted in legacy.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-4">
                  <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ background: '#C9A870' }} />
                  <p className="text-base leading-relaxed" style={{ color: '#4A4A48', fontFamily: 'Inter, sans-serif' }}>
                    {item}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Closing statement */}
          <div className="text-center py-16 px-8" style={{ background: '#1C1C1A' }}>
            <p className="text-2xl md:text-3xl font-light leading-snug mb-4" style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', color: '#FAFAF8' }}>
              Girgres is not just a name.
            </p>
            <p className="text-2xl md:text-3xl font-light" style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', color: '#C9A870' }}>
              It is who we are.
            </p>
          </div>

        </div>
      </section>

      {/* Back links */}
      <div className="flex justify-center gap-10 py-14 px-6" style={{ background: '#F2EFE9', borderTop: '1px solid #E5E2DC' }}>
        <Link
          href="/"
          className="text-xs tracking-widest uppercase hover:opacity-60 transition-opacity"
          style={{ color: '#6B6B6B', fontFamily: 'Inter, sans-serif' }}
        >
          ← Home
        </Link>
        <Link
          href="/about"
          className="text-xs tracking-widest uppercase hover:opacity-60 transition-opacity"
          style={{ color: '#6B6B6B', fontFamily: 'Inter, sans-serif' }}
        >
          About Girgres
        </Link>
        <Link
          href="/contact"
          className="text-xs tracking-widest uppercase hover:opacity-60 transition-opacity"
          style={{ color: '#6B6B6B', fontFamily: 'Inter, sans-serif' }}
        >
          Contact
        </Link>
      </div>
    </>
  );
}
