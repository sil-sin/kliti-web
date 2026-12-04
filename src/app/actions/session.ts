'use server'
import { cookies } from 'next/headers'

import { adminAuth } from '@/lib/firebase-admin'

const MAX_AGE_MS = 5 * 24 * 60 * 60 * 1000

export async function createSession(idToken: string): Promise<void> {
  const value = await adminAuth().createSessionCookie(idToken, {
    expiresIn: MAX_AGE_MS
  })
  ;(await cookies()).set('__session', value, {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    path: '/',
    maxAge: MAX_AGE_MS / 1000
  })
}

export async function clearSession(): Promise<void> {
  ;(await cookies()).delete('__session')
}
