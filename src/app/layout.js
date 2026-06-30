import GlobalState from '@/context'
import './globals.css'
import { Inter } from 'next/font/google'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'], display: 'swap' })

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
const siteTitle = 'Ecommercery — Modern Fashion Store'
const siteDescription =
  'Ecommercery is a full-stack fashion storefront built with Next.js 13, MongoDB, Stripe and Firebase — shop the collection, manage your cart, and check out securely.'

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: '%s | Ecommercery',
  },
  description: siteDescription,
  applicationName: 'Ecommercery',
  keywords: ['ecommerce', 'nextjs', 'fashion', 'online store', 'stripe', 'shopping'],
  authors: [{ name: 'Waleed Ajmal' }],
  creator: 'Waleed Ajmal',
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
    },
  },
  openGraph: {
    title: siteTitle,
    description:
      'A full-stack fashion storefront built with Next.js 13, MongoDB, Stripe and Firebase.',
    url: siteUrl,
    siteName: 'Ecommercery',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description:
      'A full-stack fashion storefront built with Next.js 13, MongoDB, Stripe and Firebase.',
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#000000',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <GlobalState>
          <Navbar />
          <main className="flex min-h-screen flex-col mt-[80px]">{children}</main>
          <Footer />
        </GlobalState>
      </body>
    </html>
  )
}
