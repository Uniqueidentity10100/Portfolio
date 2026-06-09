import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Arunachalam T. — The Code Ranger | Digital Outlaw of the Technology Frontier',
  description: 'A digital outlaw riding through the technology frontier. AI/ML Engineer, Full Stack Developer, and frontier explorer based in Bengaluru, India.',
  keywords: ['Arunachalam', 'AI/ML Engineer', 'Full Stack Developer', 'React', 'Python', 'Portfolio'],
  authors: [{ name: 'Arunachalam T.' }],
  openGraph: {
    title: 'Arunachalam T. — The Code Ranger',
    description: 'A digital outlaw riding through the technology frontier.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700;900&family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,900;1,400;1,700&family=IM+Fell+English:ital@0;1&family=Special+Elite&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-rdr-black text-rdr-cream antialiased">
        {/* Global atmospheric effects */}
        <div className="noise-overlay" aria-hidden="true" />
        <div className="vignette" aria-hidden="true" />
        {children}
      </body>
    </html>
  )
}
