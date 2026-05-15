import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer style={{ background: '#1C1C1A', color: '#FAFAF8' }} className="mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Image
              src="/images/logo.avif"
              alt="Girgres"
              width={110}
              height={36}
              className="h-9 w-auto object-contain mb-4 brightness-0 invert"
            />
            <p className="text-sm leading-relaxed" style={{ color: '#9A9890', fontFamily: 'Inter, sans-serif' }}>
              Premium porcelain surfaces crafted for lasting elegance.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="https://www.tiktok.com/@gir_gres?is_from_webapp=1&sender_device=pc" target="_blank" rel="noopener" aria-label="TikTok" className="opacity-50 hover:opacity-100 transition-opacity">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.75a8.18 8.18 0 004.77 1.52V6.82a4.85 4.85 0 01-1-.13z"/></svg>
              </a>
            </div>
          </div>

          {/* Collections */}
          <div>
            <h4 className="text-xs tracking-widest uppercase mb-5" style={{ color: '#C9A870', fontFamily: 'Inter, sans-serif' }}>Collections</h4>
            <ul className="space-y-3">
              {[
                { label: 'Pavers – North America', href: '/pavers/north-america' },
                { label: 'Pavers – World', href: '/pavers/world' },
                { label: 'Tiles – North America', href: '/tiles/north-america' },
                { label: 'Porcelain Slabs', href: '/slabs' },
                { label: 'Quartz Collection', href: '/quartz' },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm hover:text-white transition-colors duration-150" style={{ color: '#9A9890', fontFamily: 'Inter, sans-serif' }}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs tracking-widest uppercase mb-5" style={{ color: '#C9A870', fontFamily: 'Inter, sans-serif' }}>Company</h4>
            <ul className="space-y-3">
              {[
                { label: 'About Girgres', href: '/about' },
                { label: 'Contact Us', href: '/contact' },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm hover:text-white transition-colors duration-150" style={{ color: '#9A9890', fontFamily: 'Inter, sans-serif' }}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs tracking-widest uppercase mb-5" style={{ color: '#C9A870', fontFamily: 'Inter, sans-serif' }}>Get in Touch</h4>
            <address className="not-italic space-y-3">
              <p className="text-sm" style={{ color: '#9A9890', fontFamily: 'Inter, sans-serif' }}>
                7382 Chancellor Dr<br />Orlando, FL 32809
              </p>
              <p className="text-sm" style={{ color: '#9A9890', fontFamily: 'Inter, sans-serif' }}>Mon – Fri &nbsp;8 AM – 5 PM</p>
              <a href="tel:+16452070666" className="block text-sm hover:text-white transition-colors" style={{ color: '#9A9890', fontFamily: 'Inter, sans-serif' }}>
                +1 (645) 207-0666
              </a>
              <a href="mailto:info@girgres.com" className="block text-sm hover:text-white transition-colors" style={{ color: '#9A9890', fontFamily: 'Inter, sans-serif' }}>
                info@girgres.com
              </a>
            </address>
          </div>
        </div>

        <div className="mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4" style={{ borderTop: '1px solid #2E2E2C' }}>
          <p className="text-xs" style={{ color: '#5A5A58', fontFamily: 'Inter, sans-serif' }}>
            © {new Date().getFullYear()} Girgres. All rights reserved.
          </p>
          <p className="text-xs" style={{ color: '#5A5A58', fontFamily: 'Inter, sans-serif' }}>
            Surfaces. Style. Elegance.
          </p>
        </div>
      </div>
    </footer>
  );
}
