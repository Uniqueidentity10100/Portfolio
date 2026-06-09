'use client'

import { useEffect, useRef, useState } from 'react'
import { OUTLAW, CERTIFICATIONS } from '@/lib/data'

export default function WantedPoster() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const handleSubmit = () => {
    if (form.name && form.email && form.message) {
      setSent(true)
    }
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at 50% 100%, #1a0e04 0%, #0A0704 70%)' }}
    >
      <div className="max-w-5xl mx-auto px-8">

        {/* Chapter header */}
        <div
          className="text-center mb-20"
          style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.8s ease' }}
        >
          <p className="text-xs tracking-[0.5em] uppercase mb-3" style={{ color: 'var(--rdr-amber)', fontFamily: 'Special Elite, monospace' }}>
            Chapter VIII — The Final Dispatch
          </p>
          <h2 className="font-display text-4xl md:text-5xl mb-4" style={{ color: 'var(--rdr-pale)' }}>
            Wanted
          </h2>
          <p className="text-sm italic" style={{ color: 'var(--rdr-sepia)', fontFamily: 'IM Fell English, serif' }}>
            "If you need the best rider on the frontier — send word."
          </p>
          <div className="gold-rule max-w-xs mx-auto mt-4" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* Left — Wanted Poster */}
          <div
            className="wanted-poster p-8 relative"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'rotate(-1.5deg) translateY(0)' : 'rotate(-1.5deg) translateY(40px)',
              transition: 'all 0.9s ease 0.2s',
            }}
          >
            {/* Top border */}
            <div className="text-center py-3 mb-4" style={{ borderBottom: '3px solid #4A2C0A' }}>
              <p
                className="text-3xl md:text-4xl font-bold tracking-[0.3em]"
                style={{ fontFamily: 'Cinzel Decorative, serif', color: '#1a0e00', textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}
              >
                WANTED
              </p>
            </div>

            {/* "Photo" placeholder */}
            <div
              className="w-40 h-40 mx-auto mb-4 flex items-center justify-center"
              style={{
                background: 'rgba(0,0,0,0.2)',
                border: '3px solid #4A2C0A',
                boxShadow: 'inset 0 0 20px rgba(0,0,0,0.3)',
              }}
            >
              <div className="text-center">
                <div className="text-6xl mb-1">👤</div>
                <p
                  className="text-xs"
                  style={{ fontFamily: 'Special Elite, monospace', color: '#4A2C0A' }}
                >
                  [LIKENESS]
                </p>
              </div>
            </div>

            {/* Name */}
            <h3
              className="text-center text-2xl md:text-3xl font-bold mb-2"
              style={{ fontFamily: 'Playfair Display, serif', color: '#1a0e00' }}
            >
              {OUTLAW.name}
            </h3>
            <p
              className="text-center text-sm italic mb-4"
              style={{ fontFamily: 'IM Fell English, serif', color: '#4A2C0A' }}
            >
              a.k.a. "{OUTLAW.alias}"
            </p>

            <div className="h-px mb-4" style={{ background: 'rgba(74,44,10,0.4)' }} />

            {/* Status */}
            <div className="text-center mb-4">
              <p
                className="text-xs uppercase tracking-widest mb-2"
                style={{ fontFamily: 'Special Elite, monospace', color: '#6B4A1A' }}
              >
                Status
              </p>
              <p
                className="text-sm font-bold"
                style={{ fontFamily: 'Special Elite, monospace', color: '#8B2500' }}
              >
                {OUTLAW.status}
              </p>
            </div>

            {/* Crimes */}
            <div className="mb-4 p-3" style={{ background: 'rgba(0,0,0,0.1)', border: '1px solid rgba(74,44,10,0.3)' }}>
              <p
                className="text-xs uppercase tracking-widest mb-2 text-center"
                style={{ fontFamily: 'Special Elite, monospace', color: '#6B4A1A' }}
              >
                Known Crimes Against Mediocrity
              </p>
              <ul className="space-y-1">
                {[
                  'Building AI systems of extraordinary capability',
                  'Solving logistics with machine learning',
                  'Writing research papers on unsafe territory',
                  'Winning coding contests at gunpoint',
                ].map((crime, i) => (
                  <li
                    key={i}
                    className="text-xs flex gap-2"
                    style={{ fontFamily: 'Libre Baskerville, serif', color: '#2C1A0E' }}
                  >
                    <span style={{ color: '#8B2500' }}>•</span>{crime}
                  </li>
                ))}
              </ul>
            </div>

            {/* Bounty */}
            <div className="text-center py-3" style={{ borderTop: '3px double rgba(74,44,10,0.5)' }}>
              <p
                className="text-xs uppercase tracking-widest mb-1"
                style={{ fontFamily: 'Special Elite, monospace', color: '#4A2C0A' }}
              >
                Bounty for Employment
              </p>
              <p
                className="text-4xl font-bold"
                style={{ fontFamily: 'Cinzel Decorative, serif', color: '#1a0e00' }}
              >
                {OUTLAW.bounty}
              </p>
              <p
                className="text-xs mt-1"
                style={{ fontFamily: 'Special Elite, monospace', color: '#6B4A1A' }}
              >
                Per Month — Negotiable
              </p>
            </div>
          </div>

          {/* Right — Contact / Telegram form */}
          <div
            className="space-y-6"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateX(0)' : 'translateX(40px)',
              transition: 'all 0.9s ease 0.4s',
            }}
          >
            <div>
              <h3
                className="text-xl font-bold mb-2"
                style={{ fontFamily: 'Playfair Display, serif', color: 'var(--rdr-pale)' }}
              >
                Send a Telegram
              </h3>
              <p
                className="text-sm italic"
                style={{ color: 'var(--rdr-sepia)', fontFamily: 'IM Fell English, serif' }}
              >
                Dispatches received at the Bengaluru telegraph office. Response within 24 hours or your money back.
              </p>
            </div>

            {/* Contact details */}
            <div className="space-y-3">
              {[
                { icon: '📧', label: 'Wire', value: OUTLAW.email, href: `mailto:${OUTLAW.email}` },
                { icon: '📱', label: 'Telegraph', value: OUTLAW.phone, href: `tel:${OUTLAW.phone}` },
                { icon: '💼', label: 'LinkedIn', value: 'arunachalam-t-7991a525b', href: `https://${OUTLAW.linkedin}` },
                { icon: '💻', label: 'GitHub', value: 'Uniqueidentity10100', href: `https://${OUTLAW.github}` },
              ].map(contact => (
                <a
                  key={contact.label}
                  href={contact.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 group transition-all duration-300 no-underline"
                  style={{
                    background: 'rgba(44,26,14,0.4)',
                    border: '1px solid rgba(200,146,42,0.2)',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(200,146,42,0.6)')}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(200,146,42,0.2)')}
                >
                  <span className="text-xl">{contact.icon}</span>
                  <div>
                    <p
                      className="text-xs uppercase tracking-widest"
                      style={{ color: 'var(--rdr-amber)', fontFamily: 'Special Elite, monospace' }}
                    >
                      {contact.label}
                    </p>
                    <p
                      className="text-sm"
                      style={{ color: 'var(--rdr-cream)', fontFamily: 'Special Elite, monospace' }}
                    >
                      {contact.value}
                    </p>
                  </div>
                  <span
                    className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ color: 'var(--rdr-gold)' }}
                  >
                    →
                  </span>
                </a>
              ))}
            </div>

            {/* Quick message form */}
            {!sent ? (
              <div
                className="p-6"
                style={{
                  background: 'rgba(44,26,14,0.4)',
                  border: '1px solid rgba(200,146,42,0.2)',
                }}
              >
                <p
                  className="text-xs uppercase tracking-widest mb-4"
                  style={{ color: 'var(--rdr-amber)', fontFamily: 'Special Elite, monospace' }}
                >
                  — Quick Dispatch —
                </p>
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="Your name, stranger"
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    className="w-full px-4 py-2.5 text-sm outline-none transition-all"
                    style={{
                      background: 'rgba(10,7,4,0.6)',
                      border: '1px solid rgba(200,146,42,0.2)',
                      color: 'var(--rdr-cream)',
                      fontFamily: 'Special Elite, monospace',
                    }}
                    onFocus={e => (e.target.style.borderColor = 'rgba(200,146,42,0.6)')}
                    onBlur={e => (e.target.style.borderColor = 'rgba(200,146,42,0.2)')}
                  />
                  <input
                    type="email"
                    placeholder="Where to send the reply"
                    value={form.email}
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    className="w-full px-4 py-2.5 text-sm outline-none transition-all"
                    style={{
                      background: 'rgba(10,7,4,0.6)',
                      border: '1px solid rgba(200,146,42,0.2)',
                      color: 'var(--rdr-cream)',
                      fontFamily: 'Special Elite, monospace',
                    }}
                    onFocus={e => (e.target.style.borderColor = 'rgba(200,146,42,0.6)')}
                    onBlur={e => (e.target.style.borderColor = 'rgba(200,146,42,0.2)')}
                  />
                  <textarea
                    placeholder="Your message, outlaw..."
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    rows={3}
                    className="w-full px-4 py-2.5 text-sm outline-none transition-all resize-none"
                    style={{
                      background: 'rgba(10,7,4,0.6)',
                      border: '1px solid rgba(200,146,42,0.2)',
                      color: 'var(--rdr-cream)',
                      fontFamily: 'Special Elite, monospace',
                    }}
                    onFocus={e => (e.target.style.borderColor = 'rgba(200,146,42,0.6)')}
                    onBlur={e => (e.target.style.borderColor = 'rgba(200,146,42,0.2)')}
                  />
                  <button
                    onClick={handleSubmit}
                    className="w-full py-3 text-sm tracking-widest uppercase transition-all duration-300"
                    style={{
                      background: 'linear-gradient(135deg, var(--rdr-gold), var(--rdr-pale))',
                      color: 'var(--rdr-black)',
                      fontFamily: 'Special Elite, monospace',
                      border: '2px solid var(--rdr-gold)',
                      boxShadow: '0 4px 15px rgba(200,146,42,0.3)',
                    }}
                  >
                    ✦ Send Telegram ✦
                  </button>
                </div>
              </div>
            ) : (
              <div
                className="p-8 text-center"
                style={{
                  background: 'rgba(44,26,14,0.5)',
                  border: '1px solid rgba(200,146,42,0.4)',
                }}
              >
                <div className="text-4xl mb-3">✉</div>
                <p
                  className="text-lg font-bold mb-2"
                  style={{ color: 'var(--rdr-gold)', fontFamily: 'Playfair Display, serif' }}
                >
                  Telegram Dispatched
                </p>
                <p
                  className="text-sm italic"
                  style={{ color: 'var(--rdr-sepia)', fontFamily: 'IM Fell English, serif' }}
                >
                  "Your message rides on the wind. The Code Ranger will respond before sunset."
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Certifications — bottom */}
        <div
          className="mt-20 pt-16"
          style={{
            borderTop: '1px solid rgba(200,146,42,0.15)',
            opacity: visible ? 1 : 0,
            transition: 'opacity 0.8s ease 0.6s',
          }}
        >
          <p
            className="text-center text-xs uppercase tracking-widest mb-8"
            style={{ color: 'var(--rdr-amber)', fontFamily: 'Special Elite, monospace' }}
          >
            ✦ Licenses &amp; Warrants of Excellence ✦
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            {CERTIFICATIONS.map(cert => (
              <div
                key={cert.title}
                className="px-4 py-2 text-center"
                style={{
                  background: 'rgba(44,26,14,0.3)',
                  border: '1px solid rgba(200,146,42,0.2)',
                }}
              >
                <p
                  className="text-xs font-bold"
                  style={{ color: 'var(--rdr-cream)', fontFamily: 'Special Elite, monospace' }}
                >
                  {cert.title}
                </p>
                <p
                  className="text-xs"
                  style={{ color: 'var(--rdr-sepia)', fontFamily: 'Special Elite, monospace', fontSize: '0.6rem' }}
                >
                  {cert.issuer} · {cert.year}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-16 pb-8">
          <div className="gold-rule max-w-xs mx-auto mb-6" />
          <p
            className="text-xs"
            style={{ color: 'var(--rdr-sepia)', fontFamily: 'Special Elite, monospace' }}
          >
            ✦ ARUNACHALAM T. — BENGALURU TERRITORIES — MMXXVI ✦
          </p>
          <p
            className="text-xs mt-2 italic"
            style={{ color: 'rgba(139,105,20,0.5)', fontFamily: 'IM Fell English, serif' }}
          >
            "The frontier never closes for those brave enough to ride."
          </p>
        </div>
      </div>
    </section>
  )
}
