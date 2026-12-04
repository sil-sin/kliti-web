// src/context/AuthContext.tsx
'use client'
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  User
} from 'firebase/auth'
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState
} from 'react'

import { clearSession, createSession } from '@/app/actions/session'
import { ensureUserRecord } from '@/app/actions/users'
import { auth } from '@/lib/firebase'

type AuthContextType = {
  user: User | null
  loading: boolean
  // true while login, signup or Google sign-in creates the session
  signingIn: boolean
  login: (
    email: string,
    password: string
  ) => Promise<{ success: boolean; error?: string }>
  logout: () => Promise<void>
  signup: (
    email: string,
    password: string,
    name: string,
    phone?: string
  ) => Promise<{
    uid?: string
    email?: string | null
    displayName?: string
    error?: string
    success: boolean
  }>
  signInWithGoogle: () => Promise<{ user?: User; error?: string }>
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [signingIn, setSigningIn] = useState(false)

  const whileSigningIn =
    <Args extends unknown[], Result>(run: (...args: Args) => Promise<Result>) =>
    async (...args: Args) => {
      setSigningIn(true)
      try {
        return await run(...args)
      } finally {
        setSigningIn(false)
      }
    }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user)
      setLoading(false)
    })
    return () => unsubscribe()
  }, [])

  const login = whileSigningIn(async (email: string, password: string) => {
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      )
      await createSession(await userCredential.user.getIdToken())
      await ensureUserRecord({})

      return { success: true }
    } catch (error) {
      await signOut(auth).catch(() => {})
      await clearSession().catch(() => {})
      return { success: false, error: (error as Error).message }
    }
  })

  const logout = async () => {
    await clearSession()
    await signOut(auth)
  }

  const signup = whileSigningIn(
    async (email: string, password: string, name: string, phone?: string) => {
      try {
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          email,
          password
        )

        try {
          await updateProfile(userCredential.user, {
            displayName: name
          })
        } catch (profileError) {
          console.error('Failed to set display name:', profileError)
        }

        try {
          await sendEmailVerification(userCredential.user)
        } catch (verificationError) {
          console.error('Failed to send email verification:', verificationError)
        }

        try {
          await createSession(await userCredential.user.getIdToken())
        } catch (sessionError) {
          await signOut(auth).catch(() => {})
          throw sessionError
        }

        await ensureUserRecord({ name, phone })

        return {
          uid: userCredential.user.uid,
          email: userCredential.user.email,
          displayName: name,
          success: true
        }
      } catch (error) {
        await clearSession().catch(() => {})
        return {
          email: null,
          error: (error as Error).message,
          success: false
        }
      }
    }
  )

  const signInWithGoogle = whileSigningIn(async () => {
    try {
      const provider = new GoogleAuthProvider()
      const result = await signInWithPopup(auth, provider)
      await createSession(await result.user.getIdToken())
      await ensureUserRecord({})
      return { user: result.user }
    } catch (error) {
      await signOut(auth).catch(() => {})
      await clearSession().catch(() => {})
      return { error: (error as Error).message }
    }
  })

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        signingIn,
        login,
        logout,
        signup,
        signInWithGoogle
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
