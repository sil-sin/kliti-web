import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Jost } from 'next/font/google'
import './globals.css'

import Navbar from '@/components/navbar/navbar'
import Footer from '@/components/footer/footer'
import { ReactNode, Suspense } from 'react'
import { AuthProvider } from '@/context/AuthContext'
import { LocaleProvider } from '@/components/locale-provider'
import { getDictionary } from '@/lib/i18n'
import { getLocale, getT } from '@/lib/locale'

const jost = Jost({
  variable: '--font-jost',
  subsets: ['latin', 'latin-ext'],
  weight: ['200', '300', '400', '500'],
  style: ['normal', 'italic']
})

const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500'],
  style: ['normal', 'italic']
})

export const viewport: Viewport = { themeColor: '#FFFFFF' }

export async function generateMetadata(): Promise<Metadata> {
  return (await getT()).meta
}

export default async function RootLayout({
  children
}: Readonly<{
  children: ReactNode
}>) {
  const locale = await getLocale()
  const t = getDictionary(locale)

  return (
    <html lang={locale}>
      <body className={`${jost.variable} ${cormorant.variable} bg-background font-sans text-foreground text-[17px] leading-relaxed`}>
        <LocaleProvider locale={locale} t={t}>
          <AuthProvider>
            <Navbar />
            <Suspense fallback={<div className="min-h-[60svh]" />}>{children}</Suspense>
            <Footer />
          </AuthProvider>
        </LocaleProvider>
      </body>
    </html>
  )
}
