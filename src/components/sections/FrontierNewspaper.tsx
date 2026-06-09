'use client'

import { useEffect, useRef, useState } from 'react'
import { NEWSPAPERS } from '@/lib/data'

export default function FrontierNewspaper() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="research"
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0A0704 0%, #120E08 100%)' }}
    >
      <div className="max-w-6xl mx-auto px-8">

        {/* Chapter header */}
        <div
          className="text-center mb-20"
          style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.8s ease' }}
        >
          <p className="text-xs tracking-[0.5em] uppercase mb-3" style={{ color: 'var(--rdr-amber)', fontFamily: 'Special Elite, monospace' }}>
            Chapter VI — The Frontier Gazette
          </p>
          <h2 className="font-display text-4xl md:text-5xl mb-4" style={{ color: 'var(--rdr-pale)' }}>
            Research Dispatches
          </h2>
          <p className="text-sm italic" style={{ color: 'var(--rdr-sepia)', fontFamily: 'IM Fell English, serif' }}>
            "The pen is mightier than the Schofield — science dispatched from the frontier of knowledge."
          </p>
          <div className="gold-rule max-w-xs mx-auto mt-4" />
        </div>

        <div className="space-y-10">
          {NEWSPAPERS.map((paper, i) => (
            <div
              key={paper.id}
              className="newspaper-card overflow-hidden"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(40px)',
                transition: `all 0.8s ease ${0.15 * i}s`,
              }}
            >
              {/* Newspaper masthead */}
              <div
                className="px-8 py-5 text-center"
                style={{
                  background: 'rgba(0,0,0,0.12)',
                  borderBottom: '3px double rgba(74,44,10,0.5)',
                }}
              >
                <div className="flex justify-between items-center text-xs mb-3" style={{ fontFamily: 'Special Elite, monospace', color: '#6B4A1A' }}>
                  <span>{paper.edition}</span>
                  <span className="font-bold text-base" style={{ fontFamily: 'Cinzel Decorative, serif', color: '#1a0e00', letterSpacing: '0.2em' }}>
                    ✦ {paper.publication} ✦
                  </span>
                  <span>{paper.date}</span>
                </div>
                <div className="h-px" style={{ background: 'rgba(74,44,10,0.3)' }} />
                <div className="flex justify-center gap-8 mt-2 text-xs" style={{ fontFamily: 'Special Elite, monospace', color: '#8B6914' }}>
                  <span>EST. ANNO DOMINI 1886</span>
                  <span>PRICE: TWO CENTS</span>
                  <span>BENGALURU TERRITORIES</span>
                </div>
              </div>

              {/* Main content */}
              <div className="p-8">
                {/* Headline */}
                <h3
                  className="text-center text-2xl md:text-3xl font-bold leading-tight mb-3"
                  style={{
                    fontFamily: 'Playfair Display, serif',
                    color: '#1a0e00',
                    textShadow: 'none',
                  }}
                >
                  {paper.headline}
                </h3>

                <div className="h-px w-full mb-3" style={{ background: 'rgba(74,44,10,0.3)' }} />

                <p
                  className="text-center text-base italic mb-4"
                  style={{ fontFamily: 'IM Fell English, serif', color: '#4A2C0A' }}
                >
                  {paper.subheadline}
                </p>

                <div className="h-px w-full mb-6" style={{ background: 'rgba(74,44,10,0.3)' }} />

                {/* Body in newspaper columns */}
                <div
                  className="text-sm leading-relaxed"
                  style={{
                    fontFamily: 'Libre Baskerville, serif',
                    color: '#2C1A0E',
                    columns: '2',
                    columnGap: '2rem',
                    columnRule: '1px solid rgba(74,44,10,0.25)',
                  }}
                >
                  {paper.body.split('\n').map((para, j) => (
                    para.trim() ? (
                      <p key={j} className="mb-3">{para.trim()}</p>
                    ) : null
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-6 pt-4" style={{ borderTop: '1px solid rgba(74,44,10,0.3)' }}>
                  <span className="text-xs mr-2" style={{ fontFamily: 'Special Elite, monospace', color: '#6B4A1A' }}>
                    Filed under:
                  </span>
                  {paper.tags.map(tag => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-0.5"
                      style={{
                        fontFamily: 'Special Elite, monospace',
                        background: 'rgba(74,44,10,0.1)',
                        border: '1px solid rgba(74,44,10,0.3)',
                        color: '#4A2C0A',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                  <span
                    className="ml-auto text-xs font-bold italic"
                    style={{ fontFamily: 'IM Fell English, serif', color: '#8B2500' }}
                  >
                    {paper.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
