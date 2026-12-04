import { cookies, headers } from 'next/headers'
import { cache } from 'react'

import { defaultLocale, getDictionary, isLocale, type Locale } from '@/lib/i18n'

const countryLocales: Record<string, Locale> = { AL: 'sq', XK: 'sq', IT: 'it' }

export const getLocale = cache(async (): Promise<Locale> => {
  const chosen = (await cookies()).get('lang')?.value
  if (isLocale(chosen)) return chosen

  const head = await headers()
  const country = (
    head.get('x-vercel-ip-country') ?? head.get('cf-ipcountry')
  )?.toUpperCase()
  if (country) return countryLocales[country] ?? 'en'

  const browser = head.get('accept-language')?.slice(0, 2).toLowerCase()
  if (isLocale(browser)) return browser
  return browser ? 'en' : defaultLocale
})

export const getT = async () => getDictionary(await getLocale())
