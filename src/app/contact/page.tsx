'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus('sent');
        setForm({ name: '', email: '', phone: '', subject: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const inputClass = "w-full border-b py-3 bg-transparent text-sm outline-none transition-colors duration-200 placeholder-gray-400 focus:border-amber-700";
  const inputStyle = { borderColor: '#E5E2DC', color: '#1C1C1A', fontFamily: 'Inter, sans-serif' };

  return (
    <>
      <section className="relative pt-28 md:pt-40 pb-14 md:pb-20 px-6 overflow-hidden" style={{ background: '#0E0E0D' }}>
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          {[...Array(8)].map((_, i) => (
            <div key={i} className="absolute top-0 bottom-0 w-px" style={{ left: `${12.5 * i}%`, background: 'rgba(201,168,112,0.04)' }} />
          ))}
        </div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-64 pointer-events-none" style={{ background: 'radial-gradient(ellipse at top, rgba(201,168,112,0.07) 0%, transparent 70%)' }} />
        <div className="relative max-w-3xl mx-auto text-center">
          <p className="text-xs tracking-[0.3em] uppercase mb-5" style={{ color: '#C9A870', fontFamily: 'Inter, sans-serif' }}>Reach Out</p>
          <h1 className="text-5xl md:text-7xl font-light mb-6" style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', color: '#FAFAF8' }}>Contact Us</h1>
          <div className="w-16 h-px mx-auto mb-6" style={{ background: '#C9A870' }} />
          <p className="text-base max-w-lg mx-auto" style={{ color: '#6B6B6B', fontFamily: 'Inter, sans-serif' }}>We&apos;d love to hear from you. Fill in the form below or reach us directly.</p>
        </div>
      </section>

      <section className="py-24 px-6" style={{ background: '#FAFAF8' }}>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20">
          {/* Info */}
          <div>
            <p className="text-xs tracking-widest uppercase mb-6" style={{ color: '#C9A870', fontFamily: 'Inter, sans-serif' }}>
              Get in Touch
            </p>
            <h2 className="text-3xl font-light mb-8" style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', color: '#1C1C1A' }}>
              We&apos;re here to help you find the perfect surface
            </h2>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 flex items-center justify-center flex-shrink-0" style={{ background: '#F2EFE9' }}>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: '#C9A870' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium mb-0.5" style={{ color: '#1C1C1A', fontFamily: 'Inter, sans-serif' }}>Showroom</p>
                  <p className="text-sm" style={{ color: '#6B6B6B', fontFamily: 'Inter, sans-serif' }}>
                    7382 Chancellor Dr, Orlando, FL 32809
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 flex items-center justify-center flex-shrink-0" style={{ background: '#F2EFE9' }}>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: '#C9A870' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium mb-0.5" style={{ color: '#1C1C1A', fontFamily: 'Inter, sans-serif' }}>Hours</p>
                  <p className="text-sm" style={{ color: '#6B6B6B', fontFamily: 'Inter, sans-serif' }}>Mon – Fri &nbsp;8 AM – 5 PM</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 flex items-center justify-center flex-shrink-0" style={{ background: '#F2EFE9' }}>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: '#C9A870' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium mb-0.5" style={{ color: '#1C1C1A', fontFamily: 'Inter, sans-serif' }}>Phone</p>
                  <a href="tel:+16452070666" className="text-sm hover:opacity-70 transition-opacity" style={{ color: '#6B6B6B', fontFamily: 'Inter, sans-serif' }}>
                    +1 (645) 207-0666
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 flex items-center justify-center flex-shrink-0" style={{ background: '#F2EFE9' }}>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: '#C9A870' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium mb-0.5" style={{ color: '#1C1C1A', fontFamily: 'Inter, sans-serif' }}>Email</p>
                  <a href="mailto:info@girgres.com" className="text-sm hover:opacity-70 transition-opacity" style={{ color: '#6B6B6B', fontFamily: 'Inter, sans-serif' }}>
                    info@girgres.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div>
            {status === 'sent' ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-16">
                <div className="w-14 h-14 rounded-full flex items-center justify-center mb-6" style={{ background: '#F2EFE9' }}>
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: '#C9A870' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-light mb-3" style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', color: '#1C1C1A' }}>
                  Message Sent
                </h3>
                <p className="text-sm" style={{ color: '#6B6B6B', fontFamily: 'Inter, sans-serif' }}>
                  Thank you! We&apos;ll be in touch within one business day.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-8 text-sm tracking-wider uppercase border-b pb-0.5 transition-opacity hover:opacity-60"
                  style={{ color: '#1C1C1A', borderColor: '#C9A870', fontFamily: 'Inter, sans-serif' }}
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs tracking-wider uppercase mb-2" style={{ color: '#6B6B6B', fontFamily: 'Inter, sans-serif' }}>
                      Name *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className={inputClass}
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label className="block text-xs tracking-wider uppercase mb-2" style={{ color: '#6B6B6B', fontFamily: 'Inter, sans-serif' }}>
                      Email *
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={inputClass}
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs tracking-wider uppercase mb-2" style={{ color: '#6B6B6B', fontFamily: 'Inter, sans-serif' }}>
                      Phone
                    </label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className={inputClass}
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label className="block text-xs tracking-wider uppercase mb-2" style={{ color: '#6B6B6B', fontFamily: 'Inter, sans-serif' }}>
                      Subject
                    </label>
                    <input
                      type="text"
                      placeholder="Product inquiry, quote, etc."
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className={inputClass}
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs tracking-wider uppercase mb-2" style={{ color: '#6B6B6B', fontFamily: 'Inter, sans-serif' }}>
                    Message *
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Tell us about your project or inquiry..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className={inputClass + ' resize-none'}
                    style={{ ...inputStyle, borderBottom: '1px solid #E5E2DC' }}
                  />
                </div>

                {status === 'error' && (
                  <p className="text-sm text-red-500" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Something went wrong. Please email us directly at info@girgres.com
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full py-4 text-sm tracking-wider uppercase transition-opacity disabled:opacity-60"
                  style={{ background: '#1C1C1A', color: '#FAFAF8', fontFamily: 'Inter, sans-serif' }}
                >
                  {status === 'sending' ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
