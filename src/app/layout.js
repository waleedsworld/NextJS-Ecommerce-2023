import GlobalState from '@/context'
import './globals.css'
import { Inter } from 'next/font/google'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Ecommercery — Modern Fashion Store',
  description:
    'Ecommercery is a full-stack fashion storefront built with Next.js 13, MongoDB, Stripe and Firebase — shop the collection, manage your cart, and check out securely.',
  keywords: ['ecommerce', 'nextjs', 'fashion', 'online store', 'stripe', 'shopping'],
  authors: [{ name: 'Waleed Ajmal' }],
  openGraph: {
    title: 'Ecommercery — Modern Fashion Store',
    description:
      'A full-stack fashion storefront built with Next.js 13, MongoDB, Stripe and Firebase.',
    type: 'website',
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
