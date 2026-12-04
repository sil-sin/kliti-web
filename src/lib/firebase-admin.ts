import { cert, getApps, initializeApp } from 'firebase-admin/app'
import { getAuth } from 'firebase-admin/auth'
import { getFirestore } from 'firebase-admin/firestore'

// Vercel has no Google default credentials, so it gets the service account key as JSON
const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT
const adminApp = () =>
  getApps()[0] ??
  initializeApp({
    projectId: 'kliti-web',
    ...(serviceAccount && { credential: cert(JSON.parse(serviceAccount)) })
  })

export const adminDb = () => getFirestore(adminApp())
export const adminAuth = () => getAuth(adminApp())
