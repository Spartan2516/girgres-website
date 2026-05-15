'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const nav = [
  {
    label: 'Porcelain Pavers',
    children: [
      { label: 'North America Collection', href: '/pavers/north-america' },
      { label: 'World Collection', href: '/pavers/world' },
    ],
  },
  {
    label: 'Porcelain Tiles',
    children: [
      { label: 'North America Collection', href: '/tiles/north-america' },
    ],
  },
  {
    label: 'Porcelain Slabs',
    children: [
      { label: 'North America Collection', href: '/slabs' },
    ],
  },
  {
    label: 'Quartz',
    href: '/quartz',
  },
  {
    label: 'About',
    href: '/about',
  },
  {
    label: 'Contact',
    href: '/contact',
  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? 'rgba(250,250,248,0.97)' : 'rgba(250,250,248,0.0)',
        borderBottom: scrolled ? '1px solid #E5E2DC' : '1px solid transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center flex-shrink-0" style={{ cursor: 'pointer', userSelect: 'none' }} draggable={false}>
          <Image
            src="/images/logo.avif"
            alt="Girgres"
            width={120}
            height={40}
            className="h-6 md:h-9 w-auto object-contain transition-all duration-300"
            style={{ filter: scrolled ? 'none' : 'brightness(0) invert(1)', pointerEvents: 'none', userSelect: 'none' }}
            draggable={false}
            priority
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {nav.map((item) =>
            item.children ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpen(item.label)}
                onMouseLeave={() => setOpen(null)}
              >
                <button
                  className="px-4 py-2 text-sm tracking-wide transition-colors duration-200 flex items-center gap-1"
                  style={{ color: scrolled ? '#1C1C1A' : '#fff', fontFamily: 'Inter, sans-serif', fontWeight: 400 }}
                >
                  {item.label}
                  <svg className="w-3 h-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {open === item.label && (
                  <div
                    className="absolute top-full left-0 pt-1 min-w-48"
                    style={{ zIndex: 100 }}
                  >
                    <div
                      className="rounded-sm shadow-xl py-2"
                      style={{ background: 'rgba(250,250,248,0.98)', border: '1px solid #E5E2DC' }}
                    >
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-5 py-2.5 text-sm hover:text-amber-700 transition-colors duration-150"
                          style={{ color: '#1C1C1A', fontFamily: 'Inter, sans-serif' }}
                          onClick={() => setOpen(null)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href!}
                className="px-4 py-2 text-sm tracking-wide transition-colors duration-200 hover:opacity-70"
                style={{ color: scrolled ? '#1C1C1A' : '#fff', fontFamily: 'Inter, sans-serif', fontWeight: 400 }}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <div className="space-y-1.5">
            <span
              className="block w-6 h-px transition-all duration-300"
              style={{
                background: scrolled ? '#1C1C1A' : '#fff',
                transform: mobileOpen ? 'rotate(45deg) translateY(4px)' : 'none',
              }}
            />
            <span
              className="block w-6 h-px transition-all duration-300"
              style={{
                background: scrolled ? '#1C1C1A' : '#fff',
                opacity: mobileOpen ? 0 : 1,
              }}
            />
            <span
              className="block w-6 h-px transition-all duration-300"
              style={{
                background: scrolled ? '#1C1C1A' : '#fff',
                transform: mobileOpen ? 'rotate(-45deg) translateY(-4px)' : 'none',
              }}
            />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="lg:hidden border-t"
          style={{ background: 'rgba(250,250,248,0.98)', borderColor: '#E5E2DC' }}
        >
          {nav.map((item) =>
            item.children ? (
              <div key={item.label} className="border-t" style={{ borderColor: '#E5E2DC' }}>
                {/* Category label in gold — not clickable */}
                <p
                  className="px-6 pt-3.5 pb-1 text-xs tracking-widest uppercase"
                  style={{ color: '#C9A870', fontFamily: 'Inter, sans-serif' }}
                >
                  {item.label}
                </p>
                {/* Sub-items in black */}
                {item.children.map((child) => (
                  <Link
                    key={child.href}
                    href={child.href}
                    className="block px-8 py-2.5 pb-3 text-sm"
                    style={{ color: '#1C1C1A', fontFamily: 'Inter, sans-serif' }}
                    onClick={() => setMobileOpen(false)}
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href!}
                className="block px-6 py-3.5 text-xs tracking-widest uppercase border-t"
                style={{ color: '#C9A870', borderColor: '#E5E2DC', fontFamily: 'Inter, sans-serif' }}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            )
          )}
        </div>
      )}
    </header>
  );
}
