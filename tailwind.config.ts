import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // RDR2 Palette
        'rdr-black':    '#0A0704',
        'rdr-dark':     '#120E08',
        'rdr-leather':  '#2C1A0E',
        'rdr-brown':    '#4A2C0A',
        'rdr-amber':    '#8B5E1A',
        'rdr-gold':     '#C8922A',
        'rdr-pale':     '#D4A853',
        'rdr-cream':    '#E8C88A',
        'rdr-orange':   '#C85A1A',
        'rdr-rust':     '#8B2500',
        'rdr-fire':     '#FF6B2B',
        'rdr-paper':    '#C4A46B',
        'rdr-parchment':'#DDB97A',
        'rdr-sepia':    '#8B6914',
        'rdr-bone':     '#F2E0C0',
        'rdr-blood':    '#5C0A0A',
      },
      fontFamily: {
        'western':   ['"Playfair Display"', 'Georgia', 'serif'],
        'serif':     ['"IM Fell English"', 'Georgia', 'serif'],
        'mono':      ['"Special Elite"', 'Courier New', 'monospace'],
        'display':   ['"Cinzel Decorative"', 'serif'],
        'body':      ['"Libre Baskerville"', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'grain':        "url('/textures/grain.png')",
        'leather-tex':  "url('/textures/leather.jpg')",
        'paper-tex':    "url('/textures/paper.jpg')",
      },
      animation: {
        'flicker':      'flicker 3s ease-in-out infinite',
        'float':        'float 6s ease-in-out infinite',
        'dust':         'dust 8s linear infinite',
        'ember':        'ember 4s ease-in-out infinite',
        'typewriter':   'typewriter 4s steps(40) forwards',
        'fade-in':      'fadeIn 1.5s ease forwards',
        'pan-right':    'panRight 20s linear infinite',
      },
      keyframes: {
        flicker: {
          '0%, 100%': { opacity: '1' },
          '50%':       { opacity: '0.85' },
          '75%':       { opacity: '0.95' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':       { transform: 'translateY(-10px)' },
        },
        dust: {
          '0%':   { transform: 'translateX(-100vw) translateY(0)', opacity: '0' },
          '10%':  { opacity: '1' },
          '90%':  { opacity: '1' },
          '100%': { transform: 'translateX(100vw) translateY(-20px)', opacity: '0' },
        },
        ember: {
          '0%':   { transform: 'translateY(0) scale(1)', opacity: '1' },
          '100%': { transform: 'translateY(-100px) scale(0)', opacity: '0' },
        },
        typewriter: {
          'from': { width: '0' },
          'to':   { width: '100%' },
        },
        fadeIn: {
          'from': { opacity: '0', transform: 'translateY(20px)' },
          'to':   { opacity: '1', transform: 'translateY(0)' },
        },
        panRight: {
          '0%':   { backgroundPosition: '0% center' },
          '100%': { backgroundPosition: '100% center' },
        },
      },
      boxShadow: {
        'campfire': '0 0 40px rgba(200,90,26,0.4), 0 0 80px rgba(200,90,26,0.2)',
        'gold':     '0 0 20px rgba(200,146,42,0.5)',
        'inner-dark': 'inset 0 2px 20px rgba(0,0,0,0.8)',
        'parchment': '0 4px 30px rgba(0,0,0,0.6), inset 0 0 60px rgba(180,130,60,0.1)',
      },
    },
  },
  plugins: [],
}
export default config
