import Link from 'next/link';

interface CollectionPageProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  images: string[];
  pdfSrc: string;
  pdfTitle: string;
}

export default function CollectionPage({
  eyebrow,
  title,
  subtitle,
  images,
  pdfSrc,
  pdfTitle,
}: CollectionPageProps) {
  return (
    <>
      {/* ── Header ── */}
      <section
        className="relative pt-28 md:pt-40 pb-14 md:pb-20 px-6 overflow-hidden"
        style={{ background: '#0E0E0D' }}
      >
        {/* Vertical grid lines */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute top-0 bottom-0 w-px"
              style={{ left: `${12.5 * i}%`, background: 'rgba(201,168,112,0.04)' }}
            />
          ))}
        </div>
        {/* Radial glow */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-64 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at top, rgba(201,168,112,0.07) 0%, transparent 70%)' }}
        />

        <div className="relative max-w-3xl mx-auto text-center">
          <p
            className="text-xs tracking-[0.3em] uppercase mb-5"
            style={{ color: '#C9A870', fontFamily: 'Inter, sans-serif' }}
          >
            {eyebrow}
          </p>
          <h1
            className="text-5xl md:text-7xl font-light mb-6"
            style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', color: '#FAFAF8' }}
          >
            {title}
          </h1>
          <div className="w-16 h-px mx-auto mb-6" style={{ background: '#C9A870' }} />
          <p
            className="text-base max-w-lg mx-auto"
            style={{ color: '#6B6B6B', fontFamily: 'Inter, sans-serif' }}
          >
            {subtitle}
          </p>
        </div>
      </section>

      {/* ── Collection pages ── */}
      <div className="px-0 sm:px-4 md:px-10 py-6 sm:py-10 flex flex-col gap-4 sm:gap-6" style={{ background: '#141413' }}>
        {images.map((src, index) => (
          <div
            key={src}
            className="w-full"
            style={{
              boxShadow: '0 4px 32px rgba(0,0,0,0.5)',
              border: '1px solid rgba(255,255,255,0.06)',
            }}
          >
            <img
              src={src}
              alt={`${title} — page ${index + 1}`}
              loading={index < 3 ? 'eager' : 'lazy'}
              decoding="async"
              className="w-full block"
            />
          </div>
        ))}
      </div>

      {/* ── Download section ── */}
      <div
        className="flex flex-col items-center py-20 px-6 text-center"
        style={{ background: '#0E0E0D', borderTop: '1px solid #1C1C1A' }}
      >
        <div className="w-px h-12 mb-8" style={{ background: 'linear-gradient(to bottom, transparent, #C9A870)' }} />
        <p
          className="text-xs tracking-widest uppercase mb-3"
          style={{ color: '#C9A870', fontFamily: 'Inter, sans-serif' }}
        >
          Save for Later
        </p>
        <h3
          className="text-2xl font-light mb-4"
          style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', color: '#FAFAF8' }}
        >
          Download the {pdfTitle}
        </h3>
        <p
          className="text-sm mb-8 max-w-sm"
          style={{ color: '#5A5A58', fontFamily: 'Inter, sans-serif' }}
        >
          Share it with your architect, designer, or contractor.
        </p>
        <a
          href={pdfSrc}
          download
          className="inline-flex items-center gap-3 px-10 py-4 text-sm tracking-widest uppercase transition-opacity hover:opacity-80"
          style={{ background: '#C9A870', color: '#1C1C1A', fontFamily: 'Inter, sans-serif' }}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Download PDF
        </a>

        <div className="mt-16 flex gap-8 flex-wrap justify-center">
          <Link
            href="/"
            className="text-xs tracking-widest uppercase hover:opacity-60 transition-opacity"
            style={{ color: '#5A5A58', fontFamily: 'Inter, sans-serif' }}
          >
            ← All Collections
          </Link>
          <Link
            href="/contact"
            className="text-xs tracking-widest uppercase hover:opacity-60 transition-opacity"
            style={{ color: '#5A5A58', fontFamily: 'Inter, sans-serif' }}
          >
            Contact Us
          </Link>
        </div>
      </div>
    </>
  );
}
