import type { Metadata, Viewport } from 'next'
import { Geist, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'

const geist = Geist({ 
  subsets: ["latin"],
  variable: '--font-geist'
})

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-playfair'
})

export const metadata: Metadata = {
  title: {
    default: 'Koryo - The Korean Experience',
    template: '%s | Koryo Restaurant'
  },
  description: 'Experience authentic Korean cuisine at Koryo. Enjoy our delicious ramen, appetizers, soups, and continental dishes in an elegant atmosphere.',
  keywords: ['Korean restaurant', 'Korean food', 'ramen', 'Korean cuisine', 'authentic Korean', 'Koryo'],
  authors: [{ name: 'Koryo Restaurant' }],
  openGraph: {
    title: 'Koryo - The Korean Experience',
    description: 'Experience authentic Korean cuisine at Koryo. Enjoy our delicious ramen, appetizers, soups, and continental dishes in an elegant atmosphere.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Koryo Restaurant',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Koryo - The Korean Experience',
    description: 'Experience authentic Korean cuisine at Koryo.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#8fa460',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">
        <Navigation />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
        <Analytics />
      </body>
    </html>
  )
}
