'use client'

import { useEffect, useState } from 'react'

const LOADING_TIPS = [
  '"Outlaws don\'t ask permission. They write the code."',
  '"Every system has a frontier. Find it. Conquer it."',
  '"The strongest survive. The adaptable thrive."',
  '"Arthur once said: \'We\'re more than what we\'ve done.\'"',
  '"Loading the legend of Arunachalam T..."',
]

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0)
  const [tip, setTip] = useState(0)
  const [show, setShow] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(interval); return 100 }
        return p + Math.random() * 4 + 1
      })
    }, 80)

    const tipInterval = setInterval(() => {
      setTip(t => (t + 1) % LOADING_TIPS.length)
    }, 700)

    return () => { clearInterval(interval); clearInterval(tipInterval) }
  }, [])

  useEffect(() => {
    if (progress >= 100) {
      const t = setTimeout(() => setShow(false), 400)
      return () => clearTimeout(t)
    }
  }, [progress])

  if (!show) return null

  return (
    <div className="loading-screen">
      {/* Background stars */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 60 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-rdr-pale"
            style={{
              width: Math.random() * 2 + 1 + 'px',
              height: Math.random() * 2 + 1 + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              opacity: Math.random() * 0.6 + 0.1,
            }}
          />
        ))}
      </div>

      {/* Campfire glow at bottom */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-32 rounded-full opacity-20"
        style={{ background: 'radial-gradient(ellipse, #C85A1A 0%, transparent 70%)' }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-8 px-8 text-center">
        {/* Monogram */}
        <div className="relative">
          <div
            className="w-24 h-24 rounded-full border-2 flex items-center justify-center"
            style={{
              borderColor: 'var(--rdr-gold)',
              boxShadow: '0 0 30px rgba(200,146,42,0.4)',
              background: 'radial-gradient(circle, rgba(44,26,14,0.8) 0%, rgba(10,7,4,0.95) 100%)',
            }}
          >
            <span
              className="text-3xl font-display"
              style={{ color: 'var(--rdr-gold)' }}
            >
              AT
            </span>
          </div>
          {/* Orbit ring */}
          <div
            className="absolute inset-0 rounded-full border"
            style={{
              borderColor: 'rgba(200,146,42,0.3)',
              transform: 'scale(1.3)',
              animation: 'spin 8s linear infinite',
            }}
          />
        </div>

        <div>
          <p
            className="text-xs tracking-[0.4em] uppercase mb-1"
            style={{ color: 'var(--rdr-amber)', fontFamily: 'Special Elite, monospace' }}
          >
            Rockstar presents
          </p>
          <h1
            className="text-4xl md:text-5xl font-display"
            style={{ color: 'var(--rdr-pale)', textShadow: '0 0 30px rgba(200,146,42,0.4)' }}
          >
            ARUNACHALAM T.
          </h1>
          <p
            className="text-sm mt-2 tracking-widest uppercase"
            style={{ color: 'var(--rdr-amber)', fontFamily: 'Special Elite, monospace' }}
          >
            The Digital Outlaw
          </p>
        </div>

        {/* Loading bar */}
        <div className="w-72">
          <div className="loading-bar-track">
            <div
              className="loading-bar-fill"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
          <div className="flex justify-between mt-2">
            <span
              className="text-xs"
              style={{ color: 'var(--rdr-amber)', fontFamily: 'Special Elite, monospace' }}
            >
              LOADING...
            </span>
            <span
              className="text-xs"
              style={{ color: 'var(--rdr-gold)', fontFamily: 'Special Elite, monospace' }}
            >
              {Math.min(Math.round(progress), 100)}%
            </span>
          </div>
        </div>

        {/* Tip */}
        <p
          className="text-xs italic max-w-xs text-center leading-relaxed"
          style={{ color: 'var(--rdr-sepia)', fontFamily: 'IM Fell English, Georgia, serif' }}
        >
          {LOADING_TIPS[tip]}
        </p>
      </div>

      <style jsx>{`
        @keyframes spin { from { transform: scale(1.3) rotate(0deg); } to { transform: scale(1.3) rotate(360deg); } }
      `}</style>
    </div>
  )
}
