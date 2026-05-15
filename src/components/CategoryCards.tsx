'use client';

import Link from 'next/link';
import { useState } from 'react';

const categories = [
  {
    label: 'Porcelain Pavers',
    sublabel: 'North America Collection',
    href: '/pavers/north-america',
    description: 'Stylish and durable outdoor pavers for patios, driveways, and pool decks.',
    number: '01',
  },
  {
    label: 'Porcelain Pavers',
    sublabel: 'World Collection',
    href: '/pavers/world',
    description: 'International designs blending texture, tone, and timeless appeal.',
    number: '02',
  },
  {
    label: 'Porcelain Tiles',
    sublabel: 'North America Collection',
    href: '/tiles/north-america',
    description: 'Exquisite interior tiles available in varied sizes, finishes, and styles.',
    number: '03',
  },
  {
    label: 'Porcelain Slabs',
    sublabel: 'North America Collection',
    href: '/slabs',
    description: 'Large-format slabs for countertops, feature walls, and bold surfaces.',
    number: '04',
  },
  {
    label: 'Quartz',
    sublabel: 'Collection',
    href: '/quartz',
    description: 'Engineered quartz surfaces combining beauty with unmatched resilience.',
    number: '05',
  },
];

function CategoryCard({ cat }: { cat: typeof categories[0] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      href={cat.href}
      className="relative p-10 flex flex-col justify-between min-h-64 transition-all duration-300"
      style={{ background: '#FAFAF8' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Hover fill */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{ background: '#1C1C1A', opacity: hovered ? 1 : 0 }}
      />

      <div className="relative z-10">
        <span
          className="text-5xl font-light mb-6 block transition-all duration-300"
          style={{
            fontFamily: 'Cormorant Garamond, Georgia, serif',
            color: '#E5E2DC',
            opacity: hovered ? 0.15 : 1,
          }}
        >
          {cat.number}
        </span>
        <p
          className="text-xs tracking-widest uppercase mb-1"
          style={{ color: '#C9A870', fontFamily: 'Inter, sans-serif' }}
        >
          {cat.sublabel}
        </p>
        <h3
          className="text-2xl font-light mb-3 transition-colors duration-300"
          style={{
            fontFamily: 'Cormorant Garamond, Georgia, serif',
            color: hovered ? '#ffffff' : '#1C1C1A',
          }}
        >
          {cat.label}
        </h3>
        <p
          className="text-sm leading-relaxed transition-colors duration-300"
          style={{
            color: hovered ? '#d1d1cf' : '#6B6B6B',
            fontFamily: 'Inter, sans-serif',
          }}
        >
          {cat.description}
        </p>
      </div>

      <div
        className="relative z-10 mt-8 flex items-center gap-2 transition-colors duration-300"
        style={{ color: hovered ? '#ffffff' : '#1C1C1A' }}
      >
        <span className="text-xs tracking-widest uppercase" style={{ fontFamily: 'Inter, sans-serif' }}>
          View Collection
        </span>
        <svg
          className="w-4 h-4 transition-transform duration-200"
          style={{ transform: hovered ? 'translateX(4px)' : 'translateX(0)' }}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </div>
    </Link>
  );
}

export default function CategoryCards() {
  return (
    <section id="collections" className="py-24 px-6" style={{ background: '#F2EFE9' }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs tracking-widest uppercase mb-4" style={{ color: '#C9A870', fontFamily: 'Inter, sans-serif' }}>
            Our Collections
          </p>
          <h2 className="text-4xl md:text-5xl font-light" style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', color: '#1C1C1A' }}>
            Explore the Range
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px" style={{ background: '#E5E2DC' }}>
          {categories.map((cat) => (
            <CategoryCard key={cat.href} cat={cat} />
          ))}

          {/* Filler card */}
          <div className="p-10 flex items-center justify-center" style={{ background: '#1C1C1A' }}>
            <div className="text-center">
              <p className="text-xs tracking-widest uppercase mb-3" style={{ color: '#C9A870', fontFamily: 'Inter, sans-serif' }}>
                Questions?
              </p>
              <Link
                href="/contact"
                className="text-2xl font-light transition-opacity hover:opacity-60"
                style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', color: '#FAFAF8' }}
              >
                Talk to our team
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
