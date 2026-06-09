'use client'

import { useState, useEffect } from 'react'

const NAV_ITEMS = [
  { label: 'The Legend',   href: '#story',      icon: '◈' },
  { label: 'Bounties',     href: '#bounties',   icon: '✦' },
  { label: 'Case Files',   href: '#experience', icon: '⚖' },
  { label: 'Arsenal',      href: '#skills',     icon: '⚔' },
  { label: 'Gazette',      href: '#research',   icon: '📜' },
  { label: 'Campfire',     href: '#campfire',   icon: '🔥' },
  { label: 'Wanted',       href: '#contact',    icon: '★' },
]

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { threshold: 0.4 }
    )
    NAV_ITEMS.forEach(item => {
      const el = document.querySelector(item.href)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <nav
      className="rdr-nav transition-all duration-500"
      style={{
        background: scrolled
          ? 'linear-gradient(180deg, rgba(10,7,4,0.97) 0%, rgba(10,7,4,0.9) 100%)'
          : 'linear-gradient(180deg, rgba(10,7,4,0.8) 0%, transparent 100%)',
        borderBottom: scrolled ? '1px solid rgba(200,146,42,0.15)' : 'none',
      }}
    >
      {/* Logo */}
      <a href="#" className="group flex items-center gap-3 no-underline">
        <div
          className="w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 group-hover:shadow-gold"
          style={{ borderColor: 'var(--rdr-gold)', background: 'rgba(44,26,14,0.8)' }}
        >
          <span className="text-sm font-display" style={{ color: 'var(--rdr-gold)' }}>AT</span>
        </div>
        <div className="hidden md:block">
          <div className="text-xs tracking-[0.3em] uppercase" style={{ color: 'var(--rdr-amber)', fontFamily: 'Special Elite, monospace' }}>
            Arunachalam T.
          </div>
          <div className="text-xs" style={{ color: 'var(--rdr-sepia)', fontFamily: 'Special Elite, monospace' }}>
            The Code Ranger
          </div>
        </div>
      </a>

      {/* Desktop Nav */}
      <div className="hidden lg:flex items-center gap-6">
        {NAV_ITEMS.map(item => {
          const sectionId = item.href.replace('#', '')
          const isActive = activeSection === sectionId
          return (
            <a
              key={item.href}
              href={item.href}
              className="group flex items-center gap-1.5 text-xs tracking-widest uppercase transition-all duration-300 no-underline"
              style={{
                fontFamily: 'Special Elite, monospace',
                color: isActive ? 'var(--rdr-gold)' : 'var(--rdr-amber)',
                opacity: isActive ? 1 : 0.7,
                textShadow: isActive ? '0 0 10px rgba(200,146,42,0.5)' : 'none',
              }}
            >
              <span style={{ fontSize: '0.6rem', opacity: 0.7 }}>{item.icon}</span>
              {item.label}
            </a>
          )
        })}
      </div>

      {/* Mobile menu button */}
      <button
        className="lg:hidden flex flex-col gap-1.5 p-2"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {[0,1,2].map(i => (
          <span
            key={i}
            className="block w-5 h-0.5 transition-all duration-300"
            style={{ background: 'var(--rdr-gold)' }}
          />
        ))}
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="absolute top-full left-0 right-0 py-4 px-6 flex flex-col gap-3"
          style={{ background: 'rgba(10,7,4,0.98)', borderBottom: '1px solid rgba(200,146,42,0.2)' }}
        >
          {NAV_ITEMS.map(item => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 py-2 text-sm tracking-widest uppercase no-underline"
              style={{ fontFamily: 'Special Elite, monospace', color: 'var(--rdr-cream)' }}
            >
              <span style={{ color: 'var(--rdr-gold)' }}>{item.icon}</span>
              {item.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}
