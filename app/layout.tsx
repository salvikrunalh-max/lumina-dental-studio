import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Lumina Dental Studio | Premier Cosmetic Dentistry in Austin, TX',
  description: 'Experience boutique cosmetic dentistry with Dr. Elena Marquez. Personalized smile design, veneers, Invisalign, and preventive care in Austin, Texas. Schedule your complimentary consultation today.',
  keywords: ['cosmetic dentistry', 'veneers', 'smile makeover', 'Invisalign', 'dentist Austin TX', 'Dr. Elena Marquez', 'Lumina Dental Studio'],
  authors: [{ name: 'Dr. Elena Marquez, DDS, FAGD' }],
  openGraph: {
    title: 'Lumina Dental Studio | Where Science Meets Your Smile',
    description: 'Experience boutique cosmetic dentistry with Dr. Elena Marquez. Personalized care, cutting-edge technology, and results that transform your confidence.',
    url: 'https://luminadental.com',
    siteName: 'Lumina Dental Studio',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lumina Dental Studio | Premier Cosmetic Dentistry',
    description: 'Boutique cosmetic dentistry in Austin, TX. Schedule your complimentary consultation.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
