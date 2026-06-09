'use client'

import { useEffect, useState } from 'react'

interface Props {
  onComplete: () => void
}

const CINEMATIC_LINES = [
  { text: 'They said the frontier was closed.', delay: 400 },
  { text: 'They were wrong.', delay: 2000 },
  { text: 'In the age of machines and algorithms,', delay: 3800 },
  { text: 'one man still rides the untamed edge.', delay: 5400 },
]

export default function CinematicOpening({ onComplete }: Props) {
  const [visibleLines, setVisibleLines] = useState<number[]>([])
  const [showSkip, setShowSkip] = useState(false)
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    CINEMATIC_LINES.forEach((line, i) => {
      setTimeout(() => {
        setVisibleLines(prev => [...prev, i])
      }, line.delay)
    })

    const skipTimer = setTimeout(() => setShowSkip(true), 1200)
    const doneTimer = setTimeout(() => triggerFade(), 5800)

    return () => { clearTimeout(skipTimer); clearTimeout(doneTimer) }
  }, [])

  const triggerFade = () => {
    setFadeOut(true)
    setTimeout(onComplete, 800)
  }

  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at 50% 60%, #1a0e04 0%, #0A0704 60%, #000 100%)',
        transition: 'opacity 0.8s ease',
        opacity: fadeOut ? 0 : 1,
      }}
    >
      {/* Cinematic bars */}
      <div className="cinematic-bar cinematic-bar-top" />
      <div className="cinematic-bar cinematic-bar-bottom" />

      {/* Distant campfire glow */}
      <div
        className="absolute bottom-1/4 left-1/2 -translate-x-1/2"
        style={{
          width: '600px',
          height: '200px',
          background: 'radial-gradient(ellipse, rgba(200,90,26,0.15) 0%, transparent 70%)',
          filter: 'blur(30px)',
        }}
      />

      {/* Silhouette landscape */}
      <svg
        className="absolute bottom-0 w-full"
        viewBox="0 0 1440 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ opacity: 0.6 }}
      >
        {/* Mountains */}
        <path d="M0 200 L160 60 L320 140 L480 40 L640 120 L800 30 L960 100 L1120 50 L1280 110 L1440 70 L1440 200 Z" fill="#0D0A05" />
        {/* Trees */}
        <path d="M50 200 L60 150 L70 200Z" fill="#0A0804" />
        <path d="M100 200 L110 140 L120 200Z" fill="#0A0804" />
        <path d="M200 200 L215 130 L230 200Z" fill="#0A0804" />
        <path d="M1300 200 L1310 145 L1320 200Z" fill="#0A0804" />
        <path d="M1380 200 L1390 155 L1400 200Z" fill="#0A0804" />
      </svg>

      {/* Stars */}
      {Array.from({ length: 80 }).map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            width: Math.random() * 2 + 0.5 + 'px',
            height: Math.random() * 2 + 0.5 + 'px',
            background: 'white',
            top: Math.random() * 65 + '%',
            left: Math.random() * 100 + '%',
            opacity: Math.random() * 0.7 + 0.2,
            animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
            animationDelay: Math.random() * 3 + 's',
          }}
        />
      ))}

      {/* Text lines */}
      <div className="relative z-10 text-center px-8 max-w-2xl mx-auto" style={{ marginBottom: '80px' }}>
        {CINEMATIC_LINES.map((line, i) => (
          <p
            key={i}
            className="text-xl md:text-2xl leading-loose transition-all duration-1000"
            style={{
              fontFamily: 'IM Fell English, Georgia, serif',
              color: i === 1 ? 'var(--rdr-gold)' : 'var(--rdr-cream)',
              opacity: visibleLines.includes(i) ? 1 : 0,
              transform: visibleLines.includes(i) ? 'translateY(0)' : 'translateY(10px)',
              fontStyle: i === 1 ? 'normal' : 'italic',
              fontSize: i === 1 ? '1.6rem' : '1.15rem',
              textShadow: i === 1
                ? '0 0 20px rgba(200,146,42,0.6)'
                : '0 1px 3px rgba(0,0,0,0.8)',
              letterSpacing: i === 1 ? '0.1em' : '0.03em',
              marginBottom: '0.75rem',
            }}
          >
            {line.text}
          </p>
        ))}
      </div>

      {/* Skip button */}
      {showSkip && (
        <button
          onClick={triggerFade}
          className="absolute bottom-24 right-12 text-xs tracking-widest uppercase transition-opacity hover:opacity-100"
          style={{
            color: 'var(--rdr-amber)',
            fontFamily: 'Special Elite, monospace',
            opacity: 0.6,
          }}
        >
          [ Press any key to skip ]
        </button>
      )}

      <style jsx>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
  )
}
