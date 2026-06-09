'use client'

import { useEffect, useRef, useState } from 'react'
import { CASE_FILES } from '@/lib/data'

export default function CaseFiles() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [openFile, setOpenFile] = useState<string | null>(CASE_FILES[0].id)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const active = CASE_FILES.find(f => f.id === openFile)

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0A0704 0%, #0f0a05 100%)' }}
    >
      <div className="max-w-6xl mx-auto px-8">

        {/* Chapter header */}
        <div
          className="text-center mb-20"
          style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.8s ease' }}
        >
          <p className="text-xs tracking-[0.5em] uppercase mb-3" style={{ color: 'var(--rdr-amber)', fontFamily: 'Special Elite, monospace' }}>
            Chapter IV — Sheriff's Office
          </p>
          <h2 className="font-display text-4xl md:text-5xl mb-4" style={{ color: 'var(--rdr-pale)' }}>
            Case Files
          </h2>
          <p className="text-sm italic" style={{ color: 'var(--rdr-sepia)', fontFamily: 'IM Fell English, serif' }}>
            "Every job leaves evidence. These are the records of service."
          </p>
          <div className="gold-rule max-w-xs mx-auto mt-4" />
        </div>

        <div className="grid lg:grid-cols-5 gap-8">

          {/* File tabs — left */}
          <div
            className="lg:col-span-2 space-y-3"
            style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateX(0)' : 'translateX(-30px)', transition: 'all 0.8s ease 0.2s' }}
          >
            <p
              className="text-xs tracking-widest uppercase mb-4"
              style={{ color: 'var(--rdr-amber)', fontFamily: 'Special Elite, monospace' }}
            >
              Filed Cases
            </p>
            {CASE_FILES.map((file, i) => (
              <button
                key={file.id}
                className="w-full text-left p-4 transition-all duration-300 relative"
                style={{
                  background: openFile === file.id
                    ? 'linear-gradient(135deg, #c4a46b 0%, #b8903a 100%)'
                    : 'rgba(44,26,14,0.5)',
                  border: '1px solid',
                  borderColor: openFile === file.id ? 'var(--rdr-gold)' : 'rgba(200,146,42,0.2)',
                  borderLeft: openFile === file.id ? '4px solid var(--rdr-rust)' : '4px solid transparent',
                  transform: openFile === file.id ? 'translateX(4px)' : 'translateX(0)',
                }}
                onClick={() => setOpenFile(openFile === file.id ? null : file.id)}
              >
                <div
                  className="text-xs tracking-widest mb-1"
                  style={{
                    fontFamily: 'Special Elite, monospace',
                    color: openFile === file.id ? '#4A2C0A' : 'var(--rdr-amber)',
                  }}
                >
                  CASE #{file.case_number}
                </div>
                <div
                  className="text-sm font-bold"
                  style={{
                    fontFamily: 'Playfair Display, serif',
                    color: openFile === file.id ? '#1a0e00' : 'var(--rdr-pale)',
                  }}
                >
                  {file.title}
                </div>
                <div
                  className="text-xs mt-1"
                  style={{
                    fontFamily: 'Special Elite, monospace',
                    color: openFile === file.id ? '#4A2C0A' : 'var(--rdr-sepia)',
                  }}
                >
                  {file.organization}
                </div>
                <div
                  className="text-xs mt-2 inline-block px-2 py-0.5"
                  style={{
                    fontFamily: 'Special Elite, monospace',
                    color: openFile === file.id ? '#1a6b1a' : 'var(--rdr-orange)',
                    background: 'rgba(0,0,0,0.1)',
                    border: '1px solid currentColor',
                    fontSize: '0.6rem',
                    letterSpacing: '0.1em',
                  }}
                >
                  {file.classification}
                </div>
              </button>
            ))}
          </div>

          {/* Case file detail — right */}
          <div
            className="lg:col-span-3"
            style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateX(0)' : 'translateX(30px)', transition: 'all 0.8s ease 0.3s' }}
          >
            {active ? (
              <div
                className="case-file p-8 relative"
                style={{ minHeight: '500px' }}
              >
                {/* File header */}
                <div
                  className="flex justify-between items-start mb-6 pb-4"
                  style={{ borderBottom: '2px solid rgba(74,44,10,0.4)' }}
                >
                  <div>
                    <p
                      className="text-xs tracking-[0.3em] uppercase mb-1"
                      style={{ fontFamily: 'Special Elite, monospace', color: '#6B4A1A' }}
                    >
                      Sheriff's Department — Investigation File
                    </p>
                    <p
                      className="text-xs"
                      style={{ fontFamily: 'Special Elite, monospace', color: '#8B6914' }}
                    >
                      Case No. {active.case_number} | {active.period}
                    </p>
                  </div>
                  <div
                    className="text-xs px-3 py-1.5 font-bold"
                    style={{
                      fontFamily: 'Special Elite, monospace',
                      color: '#8B2500',
                      border: '2px solid #8B2500',
                      transform: 'rotate(2deg)',
                      background: 'rgba(139,37,0,0.08)',
                    }}
                  >
                    {active.threat_level}
                  </div>
                </div>

                <h3
                  className="text-2xl md:text-3xl font-bold mb-2"
                  style={{ fontFamily: 'Playfair Display, serif', color: '#1a0e00' }}
                >
                  {active.title}
                </h3>
                <p
                  className="text-sm font-bold mb-1"
                  style={{ fontFamily: 'Special Elite, monospace', color: '#4A2C0A' }}
                >
                  {active.organization}
                </p>
                <p
                  className="text-xs mb-6"
                  style={{ fontFamily: 'Special Elite, monospace', color: '#8B6914' }}
                >
                  {active.period}
                </p>

                {/* Badge */}
                <div
                  className="inline-flex items-center gap-2 px-4 py-2 mb-6"
                  style={{
                    background: 'linear-gradient(135deg, #8B5E1A, #C8922A)',
                    border: '1px solid #8B5E1A',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
                  }}
                >
                  <span style={{ color: '#F2E0C0', fontSize: '1rem' }}>⭐</span>
                  <span
                    className="text-xs tracking-widest uppercase"
                    style={{ fontFamily: 'Special Elite, monospace', color: '#F2E0C0' }}
                  >
                    {active.badge}
                  </span>
                </div>

                <p
                  className="text-sm leading-relaxed mb-6 italic"
                  style={{ fontFamily: 'IM Fell English, serif', color: '#2C1A0E' }}
                >
                  {active.summary}
                </p>

                {/* Evidence list */}
                <div>
                  <p
                    className="text-xs uppercase tracking-widest mb-3"
                    style={{ fontFamily: 'Special Elite, monospace', color: '#6B4A1A' }}
                  >
                    ─── Field Evidence ───
                  </p>
                  <ul className="space-y-3">
                    {active.evidence.map((item, i) => (
                      <li
                        key={i}
                        className="flex gap-3 items-start text-sm"
                        style={{ fontFamily: 'Libre Baskerville, serif', color: '#2C1A0E' }}
                      >
                        <span
                          style={{ color: '#8B2500', fontFamily: 'Special Elite, monospace', flexShrink: 0, marginTop: '2px' }}
                        >
                          ✦
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Filed by */}
                <div
                  className="mt-8 pt-4 flex justify-between items-end"
                  style={{ borderTop: '1px solid rgba(74,44,10,0.3)' }}
                >
                  <p
                    className="text-xs italic"
                    style={{ fontFamily: 'IM Fell English, serif', color: '#6B4A1A' }}
                  >
                    Filed by: {active.filed_by}
                  </p>
                  <div
                    className="stamp stamp-red text-xs"
                    style={{ transform: 'rotate(-5deg)' }}
                  >
                    {active.classification.includes('CLOSED') ? 'CLOSED' : 'ACTIVE'}
                  </div>
                </div>
              </div>
            ) : (
              <div
                className="flex items-center justify-center h-64 border"
                style={{ borderColor: 'rgba(200,146,42,0.2)', background: 'rgba(44,26,14,0.2)' }}
              >
                <p
                  className="text-sm italic"
                  style={{ color: 'var(--rdr-sepia)', fontFamily: 'IM Fell English, serif' }}
                >
                  Select a case file to read the details...
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
