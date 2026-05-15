import Link from 'next/link';

export const metadata = {
  title: 'Our Story | Girgres',
  description: 'The story behind Girgres — heritage, craftsmanship, and a commitment to premium porcelain surfaces.',
};

/* ─────────────────────────────────────────────
   PASTE YOUR ABOUT / STORY TEXT BELOW.
   Replace the placeholder strings with the exact
   copy from girgres.com/story and girgres.com/about.
   ───────────────────────────────────────────── */

const STORY_HEADING = 'About Girgres';

const STORY_TAGLINE = 'Girgres creates surfaces for architecture.';

const STORY_INTRO = `Our work is defined by precision, restraint, and a long view—surfaces created to serve architecture today and for years to come.`;

const STORY_BODY_1 = `Headquartered in the United States, Girgres operates a structured manufacturing network across India, Vietnam, and Indonesia, aligned around specialization and process control. Porcelain slabs and pavers are produced in India and Vietnam, where consistency and large-format accuracy are essential. Engineered quartz stone is produced in Vietnam and Indonesia, where material balance and surface uniformity are carefully managed.`;

const STORY_BODY_2 = `Girgres is built on over 30 years of direct industry experience spanning the design, marketing, and manufacturing of porcelain and ceramic surfaces. This experience guides our approach—allowing us to develop materials with a clear understanding of specification, installation, and real-world performance.`;

const STORY_BODY_3 = `Girgres works exclusively with industry professionals, including architects, interior designers, developers, builders, installers, and authorized trade partners. We do not position ourselves through volume or claims of scale. Our focus remains on reliability, clarity, and consistency.`;

const PILLARS = [
  {
    title: 'Precision',
    body: 'Every surface is developed with a clear understanding of specification, installation, and real-world performance.',
  },
  {
    title: 'Restraint',
    body: 'We do not position ourselves through volume or claims of scale. Our focus remains on reliability, clarity, and consistency.',
  },
  {
    title: 'A Long View',
    body: 'Surfaces created to serve architecture today and for years to come — intentional, not decorative.',
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-28 md:pt-40 pb-14 md:pb-24 px-6 overflow-hidden" style={{ background: '#0E0E0D' }}>
        {/* Grid lines */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          {[...Array(8)].map((_, i) => (
            <div key={i} className="absolute top-0 bottom-0 w-px" style={{ left: `${12.5 * i}%`, background: 'rgba(201,168,112,0.04)' }} />
          ))}
        </div>
        {/* Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-64 rounded-full blur-3xl pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(201,168,112,0.08) 0%, transparent 70%)' }} />

        <div className="relative max-w-3xl mx-auto text-center">
          <p className="text-xs tracking-[0.3em] uppercase mb-5" style={{ color: '#C9A870', fontFamily: 'Inter, sans-serif' }}>
            Girgres
          </p>
          <h1 className="text-5xl md:text-7xl font-light mb-6" style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', color: '#FAFAF8' }}>
            {STORY_HEADING}
          </h1>
          <div className="w-16 h-px mx-auto mb-8" style={{ background: '#C9A870' }} />
          <p className="text-base leading-relaxed" style={{ color: '#6B6B6B', fontFamily: 'Inter, sans-serif' }}>
            {STORY_TAGLINE}
          </p>
        </div>
      </section>

      {/* Story body */}
      <section className="py-24 px-6" style={{ background: '#FAFAF8' }}>
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-16 items-start">
            {/* Left: label */}
            <div className="md:col-span-2">
              <div className="sticky top-28">
                <p className="text-xs tracking-widest uppercase mb-3" style={{ color: '#C9A870', fontFamily: 'Inter, sans-serif' }}>
                  Who We Are
                </p>
                <h2 className="text-3xl md:text-4xl font-light leading-snug" style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', color: '#1C1C1A' }}>
                  Surfaces for<br />architecture
                </h2>
                <div className="w-10 h-px mt-6" style={{ background: '#C9A870' }} />
              </div>
            </div>

            {/* Right: paragraphs */}
            <div className="md:col-span-3 space-y-8">
              <p className="text-base leading-relaxed" style={{ color: '#4A4A48', fontFamily: 'Inter, sans-serif' }}>
                {STORY_INTRO}
              </p>
              <p className="text-base leading-relaxed" style={{ color: '#4A4A48', fontFamily: 'Inter, sans-serif' }}>
                {STORY_BODY_1}
              </p>
              <p className="text-base leading-relaxed" style={{ color: '#4A4A48', fontFamily: 'Inter, sans-serif' }}>
                {STORY_BODY_2}
              </p>
              <p className="text-base leading-relaxed" style={{ color: '#4A4A48', fontFamily: 'Inter, sans-serif' }}>
                {STORY_BODY_3}
              </p>
              {/* Closing statement */}
              <div className="pt-4 border-l-2 pl-6" style={{ borderColor: '#C9A870' }}>
                <p className="text-xl font-light leading-snug" style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', color: '#1C1C1A' }}>
                  Girgres is not decorative.<br />
                  It is intentional.
                </p>
                <p className="mt-3 text-xs tracking-widest uppercase" style={{ color: '#9A9890', fontFamily: 'Inter, sans-serif' }}>
                  Pronounced: GEER-gres
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-20 px-6" style={{ background: '#F2EFE9', borderTop: '1px solid #E5E2DC' }}>
        <div className="max-w-5xl mx-auto">
          <p className="text-xs tracking-widest uppercase mb-12 text-center" style={{ color: '#C9A870', fontFamily: 'Inter, sans-serif' }}>
            What We Stand For
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px" style={{ background: '#E5E2DC' }}>
            {PILLARS.map((p) => (
              <div key={p.title} className="p-10" style={{ background: '#FAFAF8' }}>
                <div className="w-8 h-px mb-6" style={{ background: '#C9A870' }} />
                <h3 className="text-2xl font-light mb-4" style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', color: '#1C1C1A' }}>
                  {p.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: '#6B6B6B', fontFamily: 'Inter, sans-serif' }}>
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Showroom */}
      <section className="py-20 px-6" style={{ background: '#1C1C1A' }}>
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs tracking-widest uppercase mb-4" style={{ color: '#C9A870', fontFamily: 'Inter, sans-serif' }}>
              Visit Us
            </p>
            <h2 className="text-3xl font-light mb-6" style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', color: '#FAFAF8' }}>
              Our Showroom
            </h2>
            <address className="not-italic space-y-3">
              <p className="text-sm" style={{ color: '#9A9890', fontFamily: 'Inter, sans-serif' }}>7382 Chancellor Dr, Orlando, FL 32809</p>
              <p className="text-sm" style={{ color: '#9A9890', fontFamily: 'Inter, sans-serif' }}>Mon – Fri &nbsp;8 AM – 5 PM</p>
              <a href="tel:+16452070666" className="block text-sm hover:text-white transition-colors" style={{ color: '#9A9890', fontFamily: 'Inter, sans-serif' }}>+1 (645) 207-0666</a>
              <a href="mailto:info@girgres.com" className="block text-sm hover:text-white transition-colors" style={{ color: '#9A9890', fontFamily: 'Inter, sans-serif' }}>info@girgres.com</a>
            </address>
          </div>
          <div className="flex flex-col gap-4">
            <Link href="/contact"
              className="px-8 py-4 text-sm tracking-wider uppercase text-center transition-colors hover:opacity-80"
              style={{ background: '#C9A870', color: '#1C1C1A', fontFamily: 'Inter, sans-serif' }}>
              Send an Inquiry
            </Link>
            <Link href="/pavers/north-america"
              className="px-8 py-4 text-sm tracking-wider uppercase text-center border transition-colors hover:bg-white hover:text-gray-900"
              style={{ borderColor: '#2E2E2C', color: '#9A9890', fontFamily: 'Inter, sans-serif' }}>
              Browse Collections
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
