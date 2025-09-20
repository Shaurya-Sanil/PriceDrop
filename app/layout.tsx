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
  title: 'PriceDrop - Smart Amazon Price Tracking & Alerts',
  description: 'Track Amazon product prices automatically and get instant alerts when prices drop. Save money with PriceDrop - your personal shopping assistant.',
  keywords: 'price tracking, Amazon price alerts, price drop notifications, shopping deals, save money shopping, PriceDrop, price comparison',
  openGraph: {
    title: 'PriceDrop - Smart Amazon Price Tracking & Alerts',
    description: 'Track Amazon product prices automatically and get instant alerts when prices drop.',
    type: 'website',
    siteName: 'PriceDrop',
  },
  robots: 'index, follow',
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#2563eb',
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
