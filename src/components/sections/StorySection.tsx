'use client'

import { useEffect, useRef, useState } from 'react'
import { OUTLAW, EDUCATION } from '@/lib/data'

export default function StorySection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0A0704 0%, #120E08 50%, #0A0704 100%)' }}
    >
      {/* Atmospheric side glow */}
      <div
        className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-96 opacity-10"
        style={{ background: 'radial-gradient(ellipse at left, var(--rdr-orange), transparent)' }}
      />

      <div className="max-w-6xl mx-auto px-8">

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
            Chapter II
          </p>
          <h2
            className="font-display text-4xl md:text-5xl"
            style={{ color: 'var(--rdr-pale)', textShadow: '0 0 30px rgba(200,146,42,0.2)' }}
          >
            The Legend
          </h2>
          <div className="gold-rule max-w-xs mx-auto mt-4" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left — Journal Entry */}
          <div
            className="relative"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateX(0)' : 'translateX(-40px)',
              transition: 'all 0.9s ease 0.2s',
            }}
          >
            {/* Journal notebook */}
            <div
              className="relative p-8 md:p-10"
              style={{
                background: 'linear-gradient(135deg, #c4a46b 0%, #b8903a 100%)',
                boxShadow: '8px 8px 0 #4A2C0A, 12px 12px 0 #2C1A0E, 0 20px 60px rgba(0,0,0,0.8)',
                transform: 'rotate(-1deg)',
              }}
            >
              {/* Binding */}
              <div
                className="absolute top-0 bottom-0 left-0 w-3"
                style={{ background: 'linear-gradient(90deg, #2C1A0E, #4A2C0A, #2C1A0E)' }}
              />
              {/* Binding holes */}
              {[20, 45, 70].map(top => (
                <div
                  key={top}
                  className="absolute left-0 w-4 h-4 rounded-full"
                  style={{
                    top: top + '%',
                    background: '#1a0e00',
                    boxShadow: 'inset 0 1px 3px rgba(255,255,255,0.1)',
                  }}
                />
              ))}

              <div className="ml-4">
                {/* Date header */}
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <p className="text-xs uppercase tracking-widest" style={{ fontFamily: 'Special Elite, monospace', color: '#4A2C0A' }}>
                      Personal Journal
                    </p>
                    <p className="text-xs mt-1" style={{ fontFamily: 'Special Elite, monospace', color: '#6B4A1A' }}>
                      Bengaluru Territories, 2026
                    </p>
                  </div>
                  <div
                    className="text-xs px-3 py-1 border"
                    style={{
                      fontFamily: 'Special Elite, monospace',
                      color: '#4A2C0A',
                      borderColor: '#8B6914',
                      background: 'rgba(139,105,20,0.1)',
                    }}
                  >
                    Vol. IV
                  </div>
                </div>

                <div className="double-rule mb-5" style={{ '--rdr-amber': '#8B6914' } as React.CSSProperties} />

                <p
                  className="text-base leading-relaxed mb-4"
                  style={{
                    fontFamily: 'IM Fell English, Georgia, serif',
                    color: '#1a0e00',
                    fontStyle: 'italic',
                  }}
                >
                  They say the frontier is closing — that every wild edge has been mapped and tamed.
                  I've been riding these digital territories since 2022, and I can tell you with certainty:
                  <strong> there is still ground no one has stood on.</strong>
                </p>

                <p
                  className="text-sm leading-relaxed mb-4"
                  style={{ fontFamily: 'Libre Baskerville, Georgia, serif', color: '#2C1A0E' }}
                >
                  Motivated by the machines others fear, I build the systems they haven't imagined.
                  AI/ML, NLP, Generative Intelligence — not tools to me, but weapons. Not threats, but territories.
                </p>

                <p
                  className="text-sm leading-relaxed"
                  style={{ fontFamily: 'Libre Baskerville, Georgia, serif', color: '#2C1A0E' }}
                >
                  Seeking opportunities as an AI/ML Engineer or Software Developer to contribute to
                  the kind of work that matters. Not the safe kind. The important kind.
                </p>

                {/* Signature */}
                <div className="mt-8 text-right">
                  <div
                    className="text-2xl"
                    style={{ fontFamily: 'Cinzel Decorative, serif', color: '#4A2C0A' }}
                  >
                    A. T.
                  </div>
                  <div
                    className="text-xs mt-1"
                    style={{ fontFamily: 'Special Elite, monospace', color: '#6B4A1A' }}
                  >
                    — The Code Ranger
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative pin */}
            <div
              className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full border-2 z-10"
              style={{
                background: 'radial-gradient(circle, #C8922A, #8B5E1A)',
                borderColor: '#8B5E1A',
                boxShadow: '0 2px 8px rgba(0,0,0,0.6)',
              }}
            />
          </div>

          {/* Right — Education & Stats */}
          <div
            className="space-y-8"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateX(0)' : 'translateX(40px)',
              transition: 'all 0.9s ease 0.4s',
            }}
          >
            {/* Education cards */}
            <div>
              <h3
                className="text-xs tracking-[0.4em] uppercase mb-6 flex items-center gap-3"
                style={{ color: 'var(--rdr-amber)', fontFamily: 'Special Elite, monospace' }}
              >
                <span style={{ color: 'var(--rdr-gold)' }}>◈</span>
                Frontier Training
              </h3>
              <div className="space-y-4">
                {EDUCATION.map((edu, i) => (
                  <div
                    key={i}
                    className="relative p-5 border-l-2"
                    style={{
                      borderColor: i === 0 ? 'var(--rdr-gold)' : 'var(--rdr-amber)',
                      background: 'rgba(44,26,14,0.3)',
                    }}
                  >
                    <div
                      className="absolute top-5 -left-1.5 w-2.5 h-2.5 rounded-full"
                      style={{ background: i === 0 ? 'var(--rdr-gold)' : 'var(--rdr-amber)' }}
                    />
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h4
                          className="text-sm font-bold mb-1"
                          style={{ color: 'var(--rdr-pale)', fontFamily: 'Playfair Display, serif' }}
                        >
                          {edu.institution}
                        </h4>
                        <p
                          className="text-xs mb-2"
                          style={{ color: 'var(--rdr-cream)', fontFamily: 'Libre Baskerville, serif' }}
                        >
                          {edu.degree}
                        </p>
                        <p
                          className="text-xs"
                          style={{ color: 'var(--rdr-gold)', fontFamily: 'Special Elite, monospace' }}
                        >
                          {edu.grade}
                        </p>
                      </div>
                      <div
                        className="text-xs whitespace-nowrap"
                        style={{ color: 'var(--rdr-sepia)', fontFamily: 'Special Elite, monospace' }}
                      >
                        {edu.period}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div>
              <h3
                className="text-xs tracking-[0.4em] uppercase mb-6 flex items-center gap-3"
                style={{ color: 'var(--rdr-amber)', fontFamily: 'Special Elite, monospace' }}
              >
                <span style={{ color: 'var(--rdr-gold)' }}>◈</span>
                Outlaw Statistics
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Projects Built', value: '3+', icon: '⚡' },
                  { label: 'Research Papers', value: '2', icon: '📜' },
                  { label: 'CGPA', value: '8.13', icon: '🎓' },
                  { label: 'Certifications', value: '8+', icon: '✦' },
                  { label: 'Internships', value: '2', icon: '⚔' },
                  { label: 'Hackathons', value: 'SIH 23', icon: '🏆' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="p-4 text-center"
                    style={{
                      background: 'rgba(44,26,14,0.4)',
                      border: '1px solid rgba(200,146,42,0.2)',
                    }}
                  >
                    <div className="text-lg mb-1">{stat.icon}</div>
                    <div
                      className="text-xl font-bold mb-1"
                      style={{ color: 'var(--rdr-gold)', fontFamily: 'Cinzel Decorative, serif' }}
                    >
                      {stat.value}
                    </div>
                    <div
                      className="text-xs"
                      style={{ color: 'var(--rdr-amber)', fontFamily: 'Special Elite, monospace' }}
                    >
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
