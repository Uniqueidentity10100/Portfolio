# RDR2 Portfolio — Complete Architecture & Implementation Guide

## Design System

### Color Palette
| Token           | Hex       | Usage                          |
|-----------------|-----------|--------------------------------|
| rdr-black       | #0A0704   | Background base                |
| rdr-dark        | #120E08   | Section backgrounds            |
| rdr-leather     | #2C1A0E   | Cards, elevated surfaces       |
| rdr-brown       | #4A2C0A   | Borders, dividers              |
| rdr-amber       | #8B5E1A   | Muted text, secondary labels   |
| rdr-gold        | #C8922A   | Primary accent, CTAs           |
| rdr-pale        | #D4A853   | Subheadings, highlights        |
| rdr-cream       | #E8C88A   | Body text on dark              |
| rdr-orange      | #C85A1A   | Taglines, alerts               |
| rdr-rust        | #8B2500   | Danger states, bullets         |
| rdr-fire        | #FF6B2B   | Embers, fire effects           |
| rdr-paper       | #C4A46B   | Poster base color              |
| rdr-parchment   | #DDB97A   | Journal, case files            |
| rdr-sepia       | #8B6914   | Muted labels                   |
| rdr-bone        | #F2E0C0   | Lightest text on dark paper    |

### Typography
| Role       | Font                  | Usage                          |
|------------|-----------------------|--------------------------------|
| Display    | Cinzel Decorative     | WANTED, ARUNACHALAM T., logos  |
| Western    | Playfair Display      | Section headings, card titles  |
| Serif      | IM Fell English       | Journal body, quotes, stories  |
| Typewriter | Special Elite         | Labels, case numbers, meta     |
| Body       | Libre Baskerville     | Descriptive paragraphs         |

## Folder Structure

```
rdr2-portfolio/
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Root layout with Google Fonts + metadata
│   │   ├── page.tsx           # Orchestrator — loading → cinematic → content
│   │   └── globals.css        # Design system CSS, animations, textures
│   ├── components/
│   │   ├── sections/
│   │   │   ├── LoadingScreen.tsx      # Game-boot loading bar with tips
│   │   │   ├── CinematicOpening.tsx   # Full-screen cinematic intro (6s)
│   │   │   ├── HeroSection.tsx        # Full-screen hero, typewriter name
│   │   │   ├── StorySection.tsx       # Journal entry + education + stats
│   │   │   ├── BountyBoard.tsx        # Projects as wanted posters
│   │   │   ├── CaseFiles.tsx          # Experience as sheriff case files
│   │   │   ├── Arsenal.tsx            # Skills as weapons (tabbed)
│   │   │   ├── FrontierNewspaper.tsx  # Research papers as newspaper
│   │   │   ├── CampfireStories.tsx    # Achievements as campfire tales
│   │   │   └── WantedPoster.tsx       # Contact as wanted poster + form
│   │   ├── effects/
│   │   │   ├── StarField.tsx          # Canvas star field (180 stars)
│   │   │   └── DustParticles.tsx      # Floating dust particles
│   │   └── ui/
│   │       └── Navigation.tsx         # Fixed nav with active section tracking
│   └── lib/
│       └── data.ts                    # All resume content → RDR2 narrative
├── tailwind.config.ts
├── tsconfig.json
├── next.config.mjs
├── package.json
├── README.md
└── ARCHITECTURE.md
```

## Section Map

| Section           | ID           | RDR2 Concept               | Source Data        |
|-------------------|--------------|----------------------------|--------------------|
| Loading Screen    | (overlay)    | Game boot sequence         | —                  |
| Cinematic Opening | (overlay)    | Pre-game intro sequence    | —                  |
| Hero              | #hero        | "The Outlaw Rides In"      | Name, tagline, bio |
| Story             | #story       | Journal entry              | Career objective   |
| Bounty Board      | #bounties    | Wanted posters             | Projects section   |
| Case Files        | #experience  | Sheriff investigation files| Experience section |
| Arsenal           | #skills      | Weapons & equipment        | Technical skills   |
| Frontier Gazette  | #research    | Newspaper front pages      | Research papers    |
| Campfire Stories  | #campfire    | Tales around the fire      | Achievements       |
| Wanted Poster     | #contact     | Wanted poster + form       | Contact info       |

## Animation Plan

### Global
- Star field: 180 stars, warm tint, gentle twinkle (IntersectionObserver)
- Noise overlay: SVG fractalNoise filter, fixed position, opacity 0.035
- Vignette: radial gradient darkening edges
- Dust particles: 18 particles drifting across screen

### Per Section
- `fade-in` class + IntersectionObserver (opacity 0→1, translateY 25px→0)
- Hero: typewriter effect at 85ms/char delay
- Loading: progress bar fills to 100% over ~3 seconds
- Cinematic: text lines fade in sequentially, full fadeout at end
- Bounty posters: slight rotation, hover snap-to-straight
- Arsenal bars: width transitions at 1.5s cubic-bezier on scroll entry
- Campfire stories: auto-advance every 6s, ember dots flicker

## Production Deployment

### Vercel (Recommended)
```bash
npm i -g vercel
vercel --prod
```

### Netlify
```bash
npm run build
# Upload .next/out or connect GitHub repo
```

### Self-hosted
```bash
npm run build && npm start
```

## Next Enhancement Steps

1. **GSAP ScrollTrigger** — Pin sections, parallax backgrounds
2. **Three.js campfire scene** — 3D fire with particle system
3. **Framer Motion page transitions** — Slide-in cinematic bars between sections
4. **Sound design** — Ambient wind, campfire crackle (Web Audio API)
5. **Custom cursor** — Gold crosshair with trail effect
6. **Lenis smooth scroll** — Buttery scroll matching RDR2's cinematic panning
7. **Loading screen 3D monogram** — Three.js spinning crest
8. **Mobile haptics** — vibration API on hover/click
