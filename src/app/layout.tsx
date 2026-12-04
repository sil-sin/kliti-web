import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Jost } from 'next/font/google'
import { ReactNode } from 'react'

import './globals.css'

import Footer from '@/components/footer/footer'
import { LocaleProvider } from '@/components/locale-provider'
import Navbar from '@/components/navbar/navbar'
import { ShutterProvider } from '@/components/ui/shutter'
import { AuthProvider } from '@/context/AuthContext'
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
      <body
        className={`${jost.variable} ${cormorant.variable} bg-background font-sans text-foreground text-[17px] leading-relaxed`}
      >
        <LocaleProvider locale={locale} t={t}>
          <AuthProvider>
            <ShutterProvider>
              <Navbar />
              {children}
              <Footer />
            </ShutterProvider>
          </AuthProvider>
        </LocaleProvider>
      </body>
    </html>
  )
}
