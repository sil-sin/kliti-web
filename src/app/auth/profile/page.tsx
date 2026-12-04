'use client'

import { sendEmailVerification } from 'firebase/auth'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

import { useI18n } from '@/components/locale-provider'
import { useAuth } from '@/context/AuthContext'

export default function Profile() {
  const { user } = useAuth()
  const router = useRouter()
  const { t } = useI18n()

  const [error, setError] = useState<string | null>(null)
  const [emailSent, setEmailSent] = useState(false)

  useEffect(() => {
    if (!user) router.push('/auth')
  }, [user, router])

  const handleResendVerification = async () => {
    if (!user) return
    try {
      await sendEmailVerification(user)
      setEmailSent(true)
    } catch (e) {
      setError(
        e instanceof Error ? e.message : 'Failed to send verification email'
      )
    }
  }

  // Show email verification notice if not verified
  if (user && !user.emailVerified) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white shadow-lg rounded-lg p-8 text-center">
          <h1 className="text-2xl font-bold mb-4">
            Email Verification Required
          </h1>
          <p className="text-gray-600 mb-6">
            Please verify your email address to access your media gallery. Check
            your inbox for the verification link.
          </p>
          <p className="text-sm text-gray-500 mb-4">
            Email: <span className="font-semibold">{user.email}</span>
          </p>
          {emailSent ? (
            <p className="text-green-600 mb-4">
              Verification email sent! Check your inbox.
            </p>
          ) : (
            <button
              onClick={handleResendVerification}
              className="bg-primary text-white px-6 py-2 rounded-md hover:bg-primary-dark transition"
            >
              Resend Verification Email
            </button>
          )}
          <button
            onClick={() => router.push('/')}
            className="block w-full mt-4 text-gray-600 hover:text-gray-800"
          >
            Back to Home
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">My Gallery</h1>
        <div className="text-sm text-gray-600">
          <p>Welcome, {user?.displayName || user?.email}</p>
        </div>
      </div>

      {error && (
        <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-4 rounded">
          Error: {error}
        </div>
      )}

      <Link href="/gallery" className="underline underline-offset-4">
        {t.gallery.profileLink}
      </Link>
    </div>
  )
}
