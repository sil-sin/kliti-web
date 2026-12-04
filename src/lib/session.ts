import { cookies } from 'next/headers'

import { adminAuth } from '@/lib/firebase-admin'

export type Session = {
  uid: string
  email: string
  role?: 'admin'
  photographerId?: string
}

export async function getSession(): Promise<Session | null> {
  const cookie = (await cookies()).get('__session')?.value
  if (!cookie) return null
  try {
    const claims = await adminAuth().verifySessionCookie(cookie, true)
    return {
      uid: claims.uid,
      email: claims.email ?? '',
      role: claims.role === 'admin' ? 'admin' : undefined,
      photographerId: claims.photographerId
    }
  } catch {
    return null
  }
}

export async function requireUser() {
  const session = await getSession()
  if (!session) throw new Error('unauthorized')
  return session
}

export async function requireAdmin() {
  const session = await requireUser()
  if (session.role !== 'admin' || !session.photographerId)
    throw new Error('unauthorized')
  return { ...session, photographerId: session.photographerId }
}
