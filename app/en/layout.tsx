import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import '../globals.css'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { en } from '@/lib/i18n/en'
import type { Dict } from '@/lib/i18n/ru'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Whitebox Robotics — RPA and Algorithmic Automation in Kazakhstan',
    template: '%s | Whitebox Robotics',
  },
  description: 'Whitebox Robotics develops RPA solutions and algorithmic trading systems for financial institutions and corporations in Kazakhstan.',
  metadataBase: new URL('https://whitebox-robotics.kz'),
}

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#0A0A0A] focus:text-white focus:text-sm focus:font-medium"
        >
          {en.skipToContent}
        </a>
        <Header lang="en" dict={en as unknown as Dict} />
        <main id="main-content" className="pt-20">
          {children}
        </main>
        <Footer dict={en as unknown as Dict} lang="en" />
      </body>
    </html>
  )
}
