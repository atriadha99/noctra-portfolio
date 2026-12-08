import './globals.css'
import type { Metadata } from 'next'
import { Space_Grotesk, Plus_Jakarta_Sans } from 'next/font/google'
import SmoothScroll from '@/components/ui/SmoothScroll'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const siteUrl = 'https://atriadha.my.id'

export const metadata: Metadata = {
  title: 'Andika Agung Triadha | Front-End Developer',
  description: 'Portfolio Andika Agung Triadha (NOCTRA), Front-End Developer di Indonesia. Proyek web dan mobile, pengalaman, dan kontak.',
  keywords: [
    'Andika Agung Triadha',
    'NOCTRA',
    'Front-End Developer',
    'Portfolio',
    'React',
    'Next.js',
    'Indonesia'
  ],
  authors: [{ name: 'Andika Agung Triadha' }],
  creator: 'Andika Agung Triadha',
  metadataBase: new URL(siteUrl),
  alternates: { canonical: siteUrl },
  icons: {
    icon: [
      { url: '/noctra-logo.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    shortcut: '/noctra-logo.svg',
    apple: '/noctra-logo.svg',
  },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    alternateLocale: 'en_US',
    url: siteUrl,
    title: 'Andika Agung Triadha | Front-End Developer',
    description: 'Front-End Developer di Indonesia. Lihat proyek, pengalaman, dan hubungi untuk kerja paruh waktu, freelance, kontrak, atau proyek.',
    siteName: 'NOCTRA Portfolio',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Andika Agung Triadha — Front-End Developer (NOCTRA)',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Andika Agung Triadha | Front-End Developer',
    description: 'Front-End Developer di Indonesia. Proyek, pengalaman, dan kontak.',
    images: ['/og-image.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" className={`${spaceGrotesk.variable} ${plusJakarta.variable}`}>
      <body className="bg-[#141414] text-[#ffffff] antialiased selection:bg-[#E50914] selection:text-white">
        <SmoothScroll />
        {children}
      </body>
    </html>
  )
}
