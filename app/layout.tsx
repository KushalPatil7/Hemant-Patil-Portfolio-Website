import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'Hemant Patil | EV Sourcing Expert | Strategic Procurement Leader',
  description: 'EV sourcing and procurement leader with 20+ years of experience in global sourcing, semiconductor supply chain, and cost optimization in automotive and electronics industries.',
  keywords: 'EV Sourcing, Procurement Leader, Supply Chain Management, Automotive Electronics, Strategic Sourcing, VAVE, Semiconductor Procurement, Hemant Patil',
  authors: [{ name: 'Hemant Patil' }],
  openGraph: {
    title: 'Hemant Patil | EV Sourcing Expert | Strategic Procurement Leader',
    description: 'EV sourcing and procurement leader with 20+ years of experience in global sourcing, semiconductor supply chain, and cost optimization in automotive and electronics industries.',
    type: 'website',
  },
  generator: 'Next.js',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0B3D91',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased" suppressHydrationWarning>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
