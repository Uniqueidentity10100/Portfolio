'use client'

import { useEffect, useRef, useState } from 'react'
import LoadingScreen from '@/components/sections/LoadingScreen'
import Navigation from '@/components/ui/Navigation'
import CinematicOpening from '@/components/sections/CinematicOpening'
import HeroSection from '@/components/sections/HeroSection'
import StorySection from '@/components/sections/StorySection'
import BountyBoard from '@/components/sections/BountyBoard'
import CaseFiles from '@/components/sections/CaseFiles'
import Arsenal from '@/components/sections/Arsenal'
import FrontierNewspaper from '@/components/sections/FrontierNewspaper'
import CampfireStories from '@/components/sections/CampfireStories'
import WantedPoster from '@/components/sections/WantedPoster'
import StarField from '@/components/effects/StarField'
import DustParticles from '@/components/effects/DustParticles'

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)
  const [cinematicDone, setCinematicDone] = useState(false)
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    // Simulate game loading
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 3200)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!isLoading) {
      // After loading, show cinematic
      const timer = setTimeout(() => {
        setCinematicDone(true)
        setShowContent(true)
      }, 6000)
      return () => clearTimeout(timer)
    }
  }, [isLoading])

  return (
    <>
      {/* Loading Screen */}
      {isLoading && <LoadingScreen />}

      {/* Star Field Background */}
      <StarField />

      {/* Cinematic Opening */}
      {!isLoading && !cinematicDone && (
        <CinematicOpening onComplete={() => { setCinematicDone(true); setShowContent(true) }} />
      )}

      {/* Main Content */}
      {showContent && (
        <main className="relative z-10">
          <Navigation />
          <DustParticles />

          {/* CHAPTER I — The Outlaw Rides In */}
          <HeroSection />

          {/* CHAPTER II — The Legend */}
          <StorySection />

          {/* CHAPTER III — Bounty Board (Projects) */}
          <BountyBoard />

          {/* CHAPTER IV — Sheriff Case Files (Experience) */}
          <CaseFiles />

          {/* CHAPTER V — The Arsenal (Skills) */}
          <Arsenal />

          {/* CHAPTER VI — Frontier Gazette (Research) */}
          <FrontierNewspaper />

          {/* CHAPTER VII — Tales by the Fire (Achievements) */}
          <CampfireStories />

          {/* CHAPTER VIII — Wanted (Contact) */}
          <WantedPoster />
        </main>
      )}
    </>
  )
}
