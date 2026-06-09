'use client'

import { useEffect, useRef, useState } from 'react'
import { CAMPFIRE_STORIES } from '@/lib/data'

function Ember({ style }: { style: React.CSSProperties }) {
  return (
    <div
      className="absolute w-1.5 h-1.5 rounded-full"
      style={{
        background: 'var(--rdr-fire)',
        boxShadow: '0 0 6px var(--rdr-fire)',
        ...style,
      }}
    />
  )
}

export default function CampfireStories() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [activeStory, setActiveStory] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  // Auto-advance stories
  useEffect(() => {
    if (!visible) return
    const timer = setInterval(() => {
      setActiveStory(s => (s + 1) % CAMPFIRE_STORIES.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [visible])

  const story = CAMPFIRE_STORIES[activeStory]

  return (
    <section
      id="campfire"
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at 50% 100%, #1a0e04 0%, #0A0704 60%)' }}
    >
      {/* Campfire glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px]"
        style={{
          background: 'radial-gradient(ellipse, rgba(200,90,26,0.2) 0%, transparent 70%)',
          filter: 'blur(20px)',
        }}
      />

      {/* Embers */}
      {visible && Array.from({ length: 15 }).map((_, i) => (
        <Ember
          key={i}
          style={{
            bottom: '5%',
            left: `${45 + (Math.random() - 0.5) * 20}%`,
            animation: `ember ${2 + Math.random() * 3}s ease-out infinite`,
            animationDelay: `${Math.random() * 4}s`,
          }}
        />
      ))}

      <div className="max-w-5xl mx-auto px-8">

        {/* Chapter header */}
        <div
          className="text-center mb-20"
          style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.8s ease' }}
        >
          <p className="text-xs tracking-[0.5em] uppercase mb-3" style={{ color: 'var(--rdr-amber)', fontFamily: 'Special Elite, monospace' }}>
            Chapter VII — Tales by the Campfire
          </p>
          <h2 className="font-display text-4xl md:text-5xl mb-4" style={{ color: 'var(--rdr-pale)' }}>
            Achievements &amp; Honors
          </h2>
          <p className="text-sm italic" style={{ color: 'var(--rdr-sepia)', fontFamily: 'IM Fell English, serif' }}>
            "Gather 'round. Every outlaw has tales worth telling."
          </p>
          <div className="gold-rule max-w-xs mx-auto mt-4" />
        </div>

        {/* Campfire scene */}
        <div className="flex flex-col items-center gap-12">

          {/* Story card */}
          <div
            className="relative max-w-2xl w-full"
            style={{
              opacity: visible ? 1 : 0,
              transition: 'opacity 0.8s ease 0.2s',
            }}
          >
            {/* Scroll / parchment styling */}
            <div
              className="relative p-10"
              style={{
                background: 'linear-gradient(135deg, #c4a46b 0%, #b8903a 80%, #a87a2a 100%)',
                boxShadow: '0 20px 60px rgba(0,0,0,0.8), inset 0 0 40px rgba(139,105,20,0.15)',
                border: '2px solid #8B6914',
              }}
            >
              {/* Top curl */}
              <div
                className="absolute top-0 left-0 right-0 h-4"
                style={{
                  background: 'linear-gradient(180deg, rgba(0,0,0,0.15), transparent)',
                  borderBottom: '1px solid rgba(74,44,10,0.3)',
                }}
              />

              {/* Icon */}
              <div className="text-center text-5xl mb-4">{story.icon}</div>

              {/* Story title */}
              <h3
                className="text-center text-2xl md:text-3xl font-bold mb-2"
                key={story.id + '-title'}
                style={{
                  fontFamily: 'Playfair Display, serif',
                  color: '#1a0e00',
                  animation: visible ? 'fadeIn 0.6s ease' : 'none',
                }}
              >
                {story.title}
              </h3>
              <p
                className="text-center text-sm mb-6 italic"
                style={{ fontFamily: 'IM Fell English, serif', color: '#4A2C0A' }}
              >
                {story.subtitle}
              </p>

              <div className="h-px mb-6" style={{ background: 'rgba(74,44,10,0.4)' }} />

              {/* Story text */}
              <p
                key={story.id + '-body'}
                className="text-sm md:text-base leading-loose text-center italic"
                style={{
                  fontFamily: 'IM Fell English, serif',
                  color: '#2C1A0E',
                  animation: visible ? 'fadeIn 0.6s ease' : 'none',
                }}
              >
                {story.story}
              </p>

              {/* Year */}
              <div className="text-center mt-6">
                <span
                  className="text-xs"
                  style={{ fontFamily: 'Special Elite, monospace', color: '#6B4A1A' }}
                >
                  ✦ {story.year} ✦
                </span>
              </div>

              {/* Ember dots */}
              <div className="flex justify-center gap-2 mt-4">
                {Array.from({ length: story.ember_count }).map((_, i) => (
                  <div
                    key={i}
                    className="w-1.5 h-1.5 rounded-full"
                    style={{
                      background: 'var(--rdr-rust)',
                      animation: `flicker ${1 + Math.random()}s ease-in-out infinite`,
                      animationDelay: `${i * 0.2}s`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Story selector dots */}
          <div className="flex gap-4 items-center">
            {CAMPFIRE_STORIES.map((s, i) => (
              <button
                key={s.id}
                onClick={() => setActiveStory(i)}
                className="flex flex-col items-center gap-2 group"
              >
                <div
                  className="transition-all duration-300"
                  style={{
                    width: activeStory === i ? '40px' : '12px',
                    height: '3px',
                    background: activeStory === i ? 'var(--rdr-gold)' : 'rgba(200,146,42,0.3)',
                    boxShadow: activeStory === i ? '0 0 10px rgba(200,146,42,0.5)' : 'none',
                  }}
                />
                {activeStory === i && (
                  <span
                    className="text-xs text-center"
                    style={{
                      fontFamily: 'Special Elite, monospace',
                      color: 'var(--rdr-amber)',
                      maxWidth: '80px',
                      lineHeight: 1.2,
                      fontSize: '0.55rem',
                      letterSpacing: '0.05em',
                    }}
                  >
                    {s.title}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
