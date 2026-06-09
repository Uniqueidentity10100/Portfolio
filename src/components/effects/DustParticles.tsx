'use client'

import { useEffect, useState } from 'react'

interface Particle {
  id: number
  top: number
  size: number
  duration: number
  delay: number
  opacity: number
}

export default function DustParticles() {
  const [particles, setParticles] = useState<Particle[]>([])

  useEffect(() => {
    setParticles(
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        top: 20 + Math.random() * 60,
        size: Math.random() * 3 + 1,
        duration: 10 + Math.random() * 12,
        delay: Math.random() * 15,
        opacity: Math.random() * 0.35 + 0.05,
      }))
    )
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-[2] overflow-hidden">
      {particles.map(p => (
        <div
          key={p.id}
          className="absolute rounded-full"
          style={{
            width: p.size + 'px',
            height: p.size * 0.4 + 'px',
            top: p.top + '%',
            background: `rgba(200,146,42,${p.opacity})`,
            animation: `dust ${p.duration}s linear ${p.delay}s infinite`,
            filter: 'blur(0.5px)',
          }}
        />
      ))}
    </div>
  )
}
