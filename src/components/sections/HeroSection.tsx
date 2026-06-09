'use client'

import { useEffect, useRef, useState } from 'react'
import { OUTLAW } from '@/lib/data'

export default function HeroSection() {
  const [textVisible, setTextVisible] = useState(false)
  const [charIndex, setCharIndex] = useState(0)
  const heroName = OUTLAW.name.toUpperCase()

  useEffect(() => {
    const t = setTimeout(() => setTextVisible(true), 300)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (!textVisible) return
    if (charIndex < heroName.length) {
      const t = setTimeout(() => setCharIndex(i => i + 1), 80)
      return () => clearTimeout(t)
    }
  }, [textVisible, charIndex, heroName.length])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at 50% 80%, #2C1A0E 0%, #120E08 40%, #0A0704 100%)' }}
    >
      {/* Horizon glow */}
      <div
        className="absolute bottom-0 left-0 right-0 h-64"
        style={{ background: 'linear-gradient(0deg, rgba(200,90,26,0.12) 0%, transparent 100%)' }}
      />

      {/* Campfire embers */}
      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={i}
          className="ember"
          style={{
            bottom: '15%',
            left: `${48 + (Math.random() - 0.5) * 6}%`,
            animationDelay: `${Math.random() * 4}s`,
            animationDuration: `${2 + Math.random() * 3}s`,
          }}
        />
      ))}

      {/* Central content */}
      <div className="relative z-10 text-center px-8 max-w-5xl mx-auto">
        {/* Chapter label */}
        <div
          className="inline-flex items-center gap-3 mb-8"
          style={{
            opacity: textVisible ? 1 : 0,
            transition: 'opacity 1s ease 0.2s',
          }}
        >
          <div className="h-px w-16" style={{ background: 'var(--rdr-amber)' }} />
          <span
            className="text-xs tracking-[0.5em] uppercase"
            style={{ color: 'var(--rdr-amber)', fontFamily: 'Special Elite, monospace' }}
          >
            Chapter I — The Outlaw Rides In
          </span>
          <div className="h-px w-16" style={{ background: 'var(--rdr-amber)' }} />
        </div>

        {/* Name — typewriter */}
        <h1
          className="font-display mb-4 leading-none"
          style={{
            fontSize: 'clamp(3rem, 10vw, 7rem)',
            color: 'var(--rdr-pale)',
            textShadow: '0 0 60px rgba(200,146,42,0.3), 0 4px 8px rgba(0,0,0,0.8)',
            letterSpacing: '0.05em',
            opacity: textVisible ? 1 : 0,
            transition: 'opacity 0.5s ease',
          }}
        >
          {heroName.substring(0, charIndex)}
          <span
            className="inline-block w-1 ml-1"
            style={{
              background: 'var(--rdr-gold)',
              height: '0.8em',
              verticalAlign: 'middle',
              animation: charIndex < heroName.length ? 'none' : 'blink 1s step-end infinite',
              opacity: charIndex < heroName.length ? 1 : 0,
            }}
          />
        </h1>

        {/* Subtitle */}
        <div
          className="mb-8"
          style={{
            opacity: charIndex >= heroName.length ? 1 : 0,
            transition: 'opacity 1s ease',
          }}
        >
          <p
            className="text-lg md:text-xl tracking-[0.2em] uppercase mb-2"
            style={{ color: 'var(--rdr-orange)', fontFamily: 'Special Elite, monospace' }}
          >
            {OUTLAW.tagline}
          </p>
          <p
            className="text-sm tracking-widest"
            style={{ color: 'var(--rdr-sepia)', fontFamily: 'Special Elite, monospace' }}
          >
            ❋ {OUTLAW.location} ❋
          </p>
        </div>

        {/* Gold divider */}
        <div className="gold-rule max-w-md mx-auto mb-8" style={{ opacity: charIndex >= heroName.length ? 1 : 0, transition: 'opacity 1s ease 0.5s' }} />

        {/* Bio excerpt */}
        <p
          className="text-base md:text-lg italic leading-loose max-w-2xl mx-auto"
          style={{
            fontFamily: 'IM Fell English, Georgia, serif',
            color: 'var(--rdr-cream)',
            opacity: charIndex >= heroName.length ? 0.9 : 0,
            transition: 'opacity 1s ease 0.8s',
          }}
        >
          "Armed with Python, React, and a reckless hunger for the untamed edges of Artificial Intelligence,
          this rider doesn't build applications. He conquers territories."
        </p>

        {/* CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row gap-4 justify-center mt-10"
          style={{
            opacity: charIndex >= heroName.length ? 1 : 0,
            transition: 'opacity 1s ease 1.2s',
          }}
        >
          <a
            href="#bounties"
            className="group relative inline-flex items-center gap-3 px-8 py-3 text-sm tracking-widest uppercase transition-all duration-300 no-underline"
            style={{
              fontFamily: 'Special Elite, monospace',
              color: 'var(--rdr-black)',
              background: 'linear-gradient(135deg, var(--rdr-gold), var(--rdr-pale))',
              border: '2px solid var(--rdr-gold)',
              boxShadow: '0 4px 20px rgba(200,146,42,0.4)',
            }}
          >
            <span>✦</span> View Bounty Board
          </a>
          <a
            href="#contact"
            className="group inline-flex items-center gap-3 px-8 py-3 text-sm tracking-widest uppercase transition-all duration-300 no-underline"
            style={{
              fontFamily: 'Special Elite, monospace',
              color: 'var(--rdr-gold)',
              background: 'transparent',
              border: '2px solid rgba(200,146,42,0.5)',
            }}
          >
            <span>★</span> Wanted Poster
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{
          opacity: charIndex >= heroName.length ? 0.6 : 0,
          transition: 'opacity 1s ease 1.5s',
          animation: 'float 3s ease-in-out infinite',
        }}
      >
        <span
          className="text-xs tracking-widest uppercase"
          style={{ color: 'var(--rdr-amber)', fontFamily: 'Special Elite, monospace' }}
        >
          Ride On
        </span>
        <div className="flex flex-col gap-1">
          {[0,1,2].map(i => (
            <div
              key={i}
              className="w-px h-3 mx-auto"
              style={{
                background: 'var(--rdr-amber)',
                opacity: 1 - i * 0.3,
                animation: `fadeDown 1.5s ease-in-out infinite`,
                animationDelay: `${i * 0.15}s`,
              }}
            />
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
        @keyframes float { 0%, 100% { transform: translateX(-50%) translateY(0); } 50% { transform: translateX(-50%) translateY(-8px); } }
        @keyframes fadeDown { 0% { opacity: 0; } 50% { opacity: 1; } 100% { opacity: 0; } }
      `}</style>
    </section>
  )
}
