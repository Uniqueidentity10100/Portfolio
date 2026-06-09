'use client'

import { useEffect, useRef, useState } from 'react'
import { BOUNTIES } from '@/lib/data'

export default function BountyBoard() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [activePoster, setActivePoster] = useState<string | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="bounties"
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0A0704 0%, #1a0e05 50%, #0A0704 100%)' }}
    >
      {/* Board texture background */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(200,146,42,0.3) 40px, rgba(200,146,42,0.3) 41px), repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(200,146,42,0.3) 40px, rgba(200,146,42,0.3) 41px)',
        }}
      />

      <div className="max-w-7xl mx-auto px-8">

        {/* Chapter header */}
        <div
          className="text-center mb-20"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s ease',
          }}
        >
          <p className="text-xs tracking-[0.5em] uppercase mb-3" style={{ color: 'var(--rdr-amber)', fontFamily: 'Special Elite, monospace' }}>
            Chapter III — The Bounty Board
          </p>
          <h2 className="font-display text-4xl md:text-5xl mb-4" style={{ color: 'var(--rdr-pale)', textShadow: '0 0 30px rgba(200,146,42,0.2)' }}>
            Projects &amp; Bounties
          </h2>
          <p className="text-sm italic" style={{ color: 'var(--rdr-sepia)', fontFamily: 'IM Fell English, serif' }}>
            "Every great project starts as a wanted outlaw — untamed, dangerous, and worth chasing."
          </p>
          <div className="gold-rule max-w-xs mx-auto mt-4" />
        </div>

        {/* Bounty Posters Grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 lg:gap-10">
          {BOUNTIES.map((bounty, i) => (
            <div
              key={bounty.id}
              className="bounty-poster cursor-pointer group"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? `rotate(${[-1.5, 0.8, -0.5, 1.2][i % 4]}deg)` : 'translateY(40px) rotate(0deg)',
                transition: `all 0.8s ease ${0.1 + i * 0.15}s`,
              }}
              onClick={() => setActivePoster(activePoster === bounty.id ? null : bounty.id)}
            >
              {/* Poster content */}
              <div className="p-6 pb-4">
                {/* Header */}
                <div
                  className="text-center py-2 mb-4 border-y-2"
                  style={{ borderColor: '#4A2C0A' }}
                >
                  <p
                    className="text-xs tracking-[0.4em] uppercase"
                    style={{ fontFamily: 'Special Elite, monospace', color: '#4A2C0A' }}
                  >
                    ✦ WANTED ✦
                  </p>
                </div>

                {/* Threat badge */}
                <div className="flex justify-between items-center mb-3">
                  <span
                    className="text-xs px-2 py-0.5 border"
                    style={{
                      fontFamily: 'Special Elite, monospace',
                      color: bounty.threat === 'EXTREME' ? '#5C0A0A' : '#4A2C0A',
                      borderColor: bounty.threat === 'EXTREME' ? '#5C0A0A' : '#8B6914',
                      background: 'rgba(0,0,0,0.05)',
                    }}
                  >
                    {bounty.threat}
                  </span>
                  <span
                    className="text-xs"
                    style={{ fontFamily: 'Special Elite, monospace', color: '#6B4A1A' }}
                  >
                    {bounty.year}
                  </span>
                </div>

                {/* Silhouette placeholder (icon) */}
                <div
                  className="w-full h-28 flex items-center justify-center mb-4 border"
                  style={{
                    background: 'rgba(0,0,0,0.12)',
                    borderColor: 'rgba(74,44,10,0.3)',
                  }}
                >
                  <div className="text-center">
                    <div className="text-4xl mb-1">
                      {bounty.id === 'mediremaster'
                        ? '⚕'
                        : bounty.id === 'virtualcare'
                          ? '🩺'
                          : bounty.id === 'allinone'
                            ? '📦'
                            : bounty.id === 'smart-finance-automator'
                              ? '💹'
                              : bounty.id === 'scam-dna'
                                ? '🧬'
                                : bounty.id === 'stratify-ai'
                                  ? '📈'
                                  : '🧾'}
                    </div>
                    <p
                      className="text-xs italic"
                      style={{ fontFamily: 'Special Elite, monospace', color: '#4A2C0A' }}
                    >
                      [PROJECT ILLUSTRATION]
                    </p>
                  </div>
                </div>

                {/* Title */}
                <h3
                  className="text-center text-xl font-bold mb-1"
                  style={{ fontFamily: 'Playfair Display, serif', color: '#1a0e00' }}
                >
                  {bounty.title}
                </h3>
                <p
                  className="text-center text-xs mb-4 italic"
                  style={{ fontFamily: 'IM Fell English, serif', color: '#4A2C0A' }}
                >
                  {bounty.subtitle}
                </p>

                <div className="h-px w-full mb-4" style={{ background: 'rgba(74,44,10,0.4)' }} />

                {/* Description */}
                <p
                  className="text-xs leading-relaxed mb-4"
                  style={{ fontFamily: 'Libre Baskerville, serif', color: '#2C1A0E' }}
                >
                  {bounty.description}
                </p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {bounty.tech.map(t => (
                    <span
                      key={t}
                      className="text-xs px-2 py-0.5"
                      style={{
                        fontFamily: 'Special Elite, monospace',
                        background: 'rgba(74,44,10,0.15)',
                        border: '1px solid rgba(74,44,10,0.3)',
                        color: '#4A2C0A',
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Poster note */}
                <p
                  className="text-xs italic text-center"
                  style={{ fontFamily: 'IM Fell English, serif', color: '#6B4A1A' }}
                >
                  {bounty.poster_note}
                </p>

                {/* Reward */}
                <div
                  className="text-center mt-4 pt-3 border-t"
                  style={{ borderColor: 'rgba(74,44,10,0.3)' }}
                >
                  <p className="text-xs uppercase tracking-widest mb-1" style={{ fontFamily: 'Special Elite, monospace', color: '#4A2C0A' }}>
                    Reward
                  </p>
                  <p
                    className="text-2xl font-bold"
                    style={{ fontFamily: 'Cinzel Decorative, serif', color: '#1a0e00' }}
                  >
                    {bounty.reward}
                  </p>
                </div>
              </div>

              {/* Status stamp */}
              <div className="absolute top-8 right-8">
                <div
                  className="stamp"
                  style={{
                    color: bounty.status === 'AT LARGE' ? '#5C0A0A' : '#1a6b1a',
                    transform: 'rotate(12deg)',
                    fontSize: '0.55rem',
                    letterSpacing: '0.15em',
                    opacity: 0.9,
                  }}
                >
                  {bounty.status}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
