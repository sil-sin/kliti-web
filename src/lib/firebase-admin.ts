import { getApps, initializeApp } from 'firebase-admin/app'
import { getAuth } from 'firebase-admin/auth'
import { getFirestore } from 'firebase-admin/firestore'

const adminApp = () => getApps()[0] ?? initializeApp({ projectId: 'kliti-web' })

export const adminDb = () => getFirestore(adminApp())
export const adminAuth = () => getAuth(adminApp())
