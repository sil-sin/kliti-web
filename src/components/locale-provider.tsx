'use client'
import { createContext, useContext, type ReactNode } from 'react'

import type { Dictionary, Locale } from '@/lib/i18n'

const LocaleContext = createContext<{ locale: Locale; t: Dictionary } | null>(
  null
)

export const LocaleProvider = ({
  locale,
  t,
  children
}: {
  locale: Locale
  t: Dictionary
  children: ReactNode
}) => (
  <LocaleContext.Provider value={{ locale, t }}>
    {children}
  </LocaleContext.Provider>
)

export const useI18n = () => {
  const value = useContext(LocaleContext)
  if (!value) throw new Error('useI18n must be used inside LocaleProvider')
  return value
}
