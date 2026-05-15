'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';

export default function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, []);

  const scrollToCollections = () => {
    document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative w-full h-screen min-h-[600px] overflow-hidden">
      {/* Video */}
      <video
        ref={videoRef}
        src="/video/hero.mp4"
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay */}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.5) 60%, rgba(0,0,0,0.7) 100%)' }}
      />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <h1
          className="text-5xl md:text-7xl lg:text-8xl font-light leading-tight mb-8"
          style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', color: '#FAFAF8' }}
        >
          Surfaces.<br />Style.<br />Elegance.
        </h1>
        <p className="text-base md:text-lg max-w-md mb-12 opacity-80" style={{ color: '#E8E4DC', fontFamily: 'Inter, sans-serif', fontWeight: 300 }}>
          Premium porcelain tiles, pavers, slabs, and quartz for spaces that inspire.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={scrollToCollections}
            className="px-8 py-3.5 text-sm tracking-wider uppercase transition-all duration-200 hover:opacity-90 cursor-pointer"
            style={{ background: '#C9A870', color: '#1C1C1A', fontFamily: 'Inter, sans-serif' }}
          >
            Explore Collections
          </button>
          <Link
            href="/contact"
            className="px-8 py-3.5 text-sm tracking-wider uppercase border transition-all duration-200 hover:bg-white hover:text-gray-900"
            style={{ borderColor: 'rgba(255,255,255,0.5)', color: '#FAFAF8', fontFamily: 'Inter, sans-serif' }}
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
