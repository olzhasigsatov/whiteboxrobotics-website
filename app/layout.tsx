import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { ru } from '@/lib/i18n/ru'

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Whitebox Robotics — RPA и автоматизация в Казахстане',
    template: '%s | Whitebox Robotics',
  },
 icons: {
  icon: '/favicon.ico.png',
},
 description:
    'Whitebox Robotics разрабатывает RPA-решения и алгоритмические торговые системы для финансовых институтов и корпораций в Казахстане.',
  metadataBase: new URL('https://whitebox-robotics.kz'),
  openGraph: {
    siteName: 'Whitebox Robotics',
    locale: 'ru_RU',
    type: 'website',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  keywords: [
  'Whitebox Robotics',
  'RPA Казахстан',
  'UiPath Казахстан',
  'автоматизация',
  'автоматизация казначейства',
  'fintech',
  'algorithmic trading',
  'FX automation',
  'финансовая автоматизация',
],
twitter: {
    card: 'summary_large_image',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru" className={inter.variable}>
      <body className="font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#0A0A0A] focus:text-white focus:text-sm focus:font-medium"
        >
          {ru.skipToContent}
        </a>
        <Header lang="ru" dict={ru} />
        <main id="main-content" className="pt-20">
          {children}
        </main>
        <Footer dict={ru} lang="ru" />
      </body>
    </html>
  )
}
