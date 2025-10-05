import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: 'GEM Portal - AI-Powered Government e-Marketplace Bidding Platform',
  description: 'Discover and bid on government tenders with our AI-powered search. Find the best opportunities across various sectors with accurate, real-time results. Developed by IITians for precise and efficient bid searching.',
  keywords: ['government tenders', 'GEM portal', 'e-procurement', 'bid search', 'government contracts', 'tender search', 'AI-powered search', 'IIT developed'],
  openGraph: {
    title: 'GEM Portal - AI-Powered Government e-Marketplace',
    description: 'Advanced AI-powered search for government tenders and bids. Find the best opportunities with precision.',
    url: 'https://your-gem-portal.com',
    siteName: 'GEM Portal',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'GEM Portal - AI-Powered Tender Search',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GEM Portal - AI-Powered Government e-Marketplace',
    description: 'Discover government tenders with our advanced AI search technology',
    creator: '@gembidding',
    images: ['/og-image.jpg'],
  },
}

export default function RootLayout({
  children,
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
