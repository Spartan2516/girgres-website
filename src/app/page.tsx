import Link from 'next/link';
import HeroVideo from '@/components/HeroVideo';
import CategoryCards from '@/components/CategoryCards';

export default function Home() {
  return (
    <>
      <HeroVideo />
      <CategoryCards />

      {/* Brand statement */}
      <section className="py-28 px-6" style={{ background: '#FAFAF8' }}>
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs tracking-widest uppercase mb-6" style={{ color: '#C9A870', fontFamily: 'Inter, sans-serif' }}>
            Our Promise
          </p>
          <h2 className="text-4xl md:text-5xl font-light leading-tight mb-8" style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', color: '#1C1C1A' }}>
            Every surface tells a story of craftsmanship and beauty
          </h2>
          <p className="text-base leading-relaxed mb-10" style={{ color: '#6B6B6B', fontFamily: 'Inter, sans-serif' }}>
            From sweeping outdoor pavers to fine-grained interior tiles, Girgres brings you premium porcelain surfaces designed to endure and inspire. Each piece in our collection is selected for its quality, finish, and lasting elegance.
          </p>
          <Link
            href="/story"
            className="inline-flex items-center gap-2 text-sm tracking-wider uppercase border-b pb-0.5 transition-opacity hover:opacity-60"
            style={{ color: '#1C1C1A', borderColor: '#C9A870', fontFamily: 'Inter, sans-serif' }}
          >
            Our Story
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 px-6" style={{ background: '#1C1C1A' }}>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-light mb-4" style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', color: '#FAFAF8' }}>
            Ready to transform your space?
          </h2>
          <p className="text-sm mb-8" style={{ color: '#9A9890', fontFamily: 'Inter, sans-serif' }}>
            Visit our showroom or reach out to our team — we&apos;re here to help you find the perfect surface.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 py-3.5 text-sm tracking-wider uppercase transition-colors duration-200"
              style={{ background: '#C9A870', color: '#1C1C1A', fontFamily: 'Inter, sans-serif' }}
            >
              Get in Touch
            </Link>
            <Link
              href="/#collections"
              className="px-8 py-3.5 text-sm tracking-wider uppercase border transition-colors duration-200 hover:bg-white hover:text-gray-900"
              style={{ borderColor: '#5A5A58', color: '#FAFAF8', fontFamily: 'Inter, sans-serif' }}
            >
              Browse Collections
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
