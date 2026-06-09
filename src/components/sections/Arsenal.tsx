'use client'

import { useEffect, useRef, useState } from 'react'
import { ARSENAL } from '@/lib/data'

function WeaponBar({ ammo, visible }: { ammo: number, visible: boolean }) {
  return (
    <div className="ammo-bar">
      <div
        className="ammo-fill"
        style={{ width: visible ? `${ammo}%` : '0%' }}
      />
    </div>
  )
}

function ConditionBadge({ condition }: { condition: string }) {
  const colors: Record<string, string> = {
    Pristine: '#C8922A',
    Good: '#8B6914',
    Worn: '#6B4A1A',
    New: '#2A7A5A',
  }
  return (
    <span
      className="text-xs px-1.5 py-0.5 border"
      style={{
        fontFamily: 'Special Elite, monospace',
        color: colors[condition] || '#8B6914',
        borderColor: colors[condition] || '#8B6914',
        background: 'rgba(0,0,0,0.2)',
        fontSize: '0.55rem',
        letterSpacing: '0.08em',
      }}
    >
      {condition}
    </span>
  )
}

export default function Arsenal() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [activeCategory, setActiveCategory] = useState('sidearms')

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const categoryKeys = Object.keys(ARSENAL) as (keyof typeof ARSENAL)[]
  const activeData = ARSENAL[activeCategory as keyof typeof ARSENAL]

  const categoryIcons: Record<string, string> = {
    sidearms: '🔫',
    rifles: '🎯',
    special: '⚡',
    equipment: '⚙',
  }

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0A0704 0%, #150c06 50%, #0A0704 100%)' }}
    >
      {/* Subtle campfire glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-48 opacity-10"
        style={{ background: 'radial-gradient(ellipse, var(--rdr-orange), transparent)', filter: 'blur(40px)' }}
      />

      <div className="max-w-6xl mx-auto px-8">

        {/* Chapter header */}
        <div
          className="text-center mb-20"
          style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.8s ease' }}
        >
          <p className="text-xs tracking-[0.5em] uppercase mb-3" style={{ color: 'var(--rdr-amber)', fontFamily: 'Special Elite, monospace' }}>
            Chapter V — The Armory
          </p>
          <h2 className="font-display text-4xl md:text-5xl mb-4" style={{ color: 'var(--rdr-pale)' }}>
            Arsenal &amp; Equipment
          </h2>
          <p className="text-sm italic" style={{ color: 'var(--rdr-sepia)', fontFamily: 'IM Fell English, serif' }}>
            "A man is only as good as his weapons. Know yours. Master yours."
          </p>
          <div className="gold-rule max-w-xs mx-auto mt-4" />
        </div>

        {/* Category selector */}
        <div
          className="flex flex-wrap gap-3 justify-center mb-12"
          style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.8s ease 0.2s' }}
        >
          {categoryKeys.map(key => (
            <button
              key={key}
              className="flex items-center gap-2 px-5 py-2.5 text-xs tracking-widest uppercase transition-all duration-300"
              style={{
                fontFamily: 'Special Elite, monospace',
                background: activeCategory === key
                  ? 'linear-gradient(135deg, var(--rdr-gold), var(--rdr-pale))'
                  : 'rgba(44,26,14,0.5)',
                color: activeCategory === key ? 'var(--rdr-black)' : 'var(--rdr-amber)',
                border: '1px solid',
                borderColor: activeCategory === key ? 'var(--rdr-gold)' : 'rgba(200,146,42,0.3)',
                boxShadow: activeCategory === key ? '0 4px 15px rgba(200,146,42,0.3)' : 'none',
              }}
              onClick={() => setActiveCategory(key)}
            >
              <span>{categoryIcons[key]}</span>
              {ARSENAL[key].label}
            </button>
          ))}
        </div>

        {/* Active category label */}
        <div
          className="text-center mb-8"
          style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.8s ease 0.3s' }}
        >
          <p
            className="text-xs italic"
            style={{ color: 'var(--rdr-sepia)', fontFamily: 'IM Fell English, serif' }}
          >
            {activeData.description}
          </p>
        </div>

        {/* Weapons grid */}
        <div
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.8s ease 0.4s' }}
        >
          {activeData.weapons.map((weapon, i) => (
            <div
              key={weapon.name}
              className="group relative p-5 transition-all duration-300"
              style={{
                background: 'rgba(44,26,14,0.4)',
                border: '1px solid rgba(200,146,42,0.15)',
                transform: visible ? 'translateY(0)' : 'translateY(20px)',
                transition: `all 0.5s ease ${0.05 * i}s`,
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(200,146,42,0.5)'
                ;(e.currentTarget as HTMLDivElement).style.background = 'rgba(44,26,14,0.7)'
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(200,146,42,0.15)'
                ;(e.currentTarget as HTMLDivElement).style.background = 'rgba(44,26,14,0.4)'
              }}
            >
              {/* Weapon type label */}
              <div className="flex justify-between items-start mb-3">
                <span
                  className="text-xs"
                  style={{ fontFamily: 'Special Elite, monospace', color: 'var(--rdr-sepia)' }}
                >
                  {weapon.type}
                </span>
                <ConditionBadge condition={weapon.condition} />
              </div>

              {/* Weapon name */}
              <h4
                className="text-base font-bold mb-3"
                style={{
                  fontFamily: 'Playfair Display, serif',
                  color: 'var(--rdr-pale)',
                  textShadow: '0 0 10px rgba(200,146,42,0.2)',
                }}
              >
                {weapon.name}
              </h4>

              {/* Ammo/proficiency bar */}
              <div className="mb-2">
                <div className="flex justify-between mb-1">
                  <span
                    className="text-xs"
                    style={{ fontFamily: 'Special Elite, monospace', color: 'var(--rdr-amber)', fontSize: '0.6rem' }}
                  >
                    PROFICIENCY
                  </span>
                  <span
                    className="text-xs"
                    style={{ fontFamily: 'Special Elite, monospace', color: 'var(--rdr-gold)', fontSize: '0.6rem' }}
                  >
                    {weapon.ammo}%
                  </span>
                </div>
                <WeaponBar ammo={weapon.ammo} visible={visible} />
              </div>

              {/* Ammo dots visual */}
              <div className="flex gap-1 mt-2">
                {Array.from({ length: 10 }).map((_, j) => (
                  <div
                    key={j}
                    className="rounded-full transition-all duration-500"
                    style={{
                      width: '6px',
                      height: '6px',
                      background: j < Math.round(weapon.ammo / 10)
                        ? 'var(--rdr-gold)'
                        : 'rgba(200,146,42,0.15)',
                      transitionDelay: `${0.05 * j + 0.5}s`,
                    }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
