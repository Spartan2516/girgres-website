import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center px-6">
      <p className="text-xs tracking-widest uppercase mb-4" style={{ color: '#C9A870', fontFamily: 'Inter, sans-serif' }}>
        404
      </p>
      <h1 className="text-5xl font-light mb-4" style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', color: '#1C1C1A' }}>
        Page Not Found
      </h1>
      <p className="text-sm mb-10" style={{ color: '#6B6B6B', fontFamily: 'Inter, sans-serif' }}>
        The page you&apos;re looking for doesn&apos;t exist.
      </p>
      <Link
        href="/"
        className="px-8 py-3.5 text-sm tracking-wider uppercase transition-opacity hover:opacity-70"
        style={{ background: '#1C1C1A', color: '#FAFAF8', fontFamily: 'Inter, sans-serif' }}
      >
        Back to Home
      </Link>
    </div>
  );
}
