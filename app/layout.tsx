import Navbar from '@/components/Navbar'
import './globals.css'
import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import SiteLikeFooter from '@/components/SiteLikeFooter'

const inter = Inter({ subsets: ['latin'] })
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700']
})

export const metadata: Metadata = {
  title: 'PriceDrop - Smart Amazon Price Tracker',
  description: 'Track Amazon product prices effortlessly and get instant email alerts when prices drop. Save money with intelligent price monitoring and notifications for your favorite products.',
  keywords: 'PriceDrop, Amazon price tracker, price monitoring, price alerts, shopping deals, price drop notifications, Amazon deals, price history, save money shopping',
  authors: [{ name: 'Shaurya Sanil' }],
  creator: 'Shaurya Sanil',
  publisher: 'PriceDrop',
  openGraph: {
    title: 'PriceDrop - Smart Amazon Price Tracker',
    description: 'Track Amazon product prices effortlessly and get instant email alerts when prices drop. Save money with intelligent price monitoring.',
    type: 'website',
    locale: 'en_US',
    siteName: 'PriceDrop',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PriceDrop - Smart Amazon Price Tracker',
    description: 'Track Amazon prices and save money with instant price drop alerts',
    creator: '@ShauryaSanil',
  },
  metadataBase: new URL('https://pricedrop.vercel.app'),
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-video-preview': -1,
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/assets/icons/logo.svg',
    shortcut: '/assets/icons/logo.svg',
    apple: '/assets/icons/logo.svg',
    other: {
      rel: 'apple-touch-icon-precomposed',
      url: '/assets/icons/logo.svg',
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <main className="max-w-10xl mx-auto">
          <Navbar />
          {children}
        </main>
        <footer className="w-full py-6 text-center border-t mt-10 bg-white">
          <SiteLikeFooter />
        </footer>
      </body>
    </html>
  )
}
