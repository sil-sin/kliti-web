'use client'
import { sendEmailVerification } from 'firebase/auth'
import { useState } from 'react'

import { useI18n } from '@/components/locale-provider'
import { useAuth } from '@/context/AuthContext'

const VerifyEmail = ({ email }: { email: string }) => {
  const { user } = useAuth()
  const { t } = useI18n()
  const [state, setState] = useState<'idle' | 'sent' | 'error'>('idle')

  const resend = async () => {
    try {
      // throws when the browser has no Firebase user, e.g. signed out in another tab
      await sendEmailVerification(user!)
      setState('sent')
    } catch {
      setState('error')
    }
  }

  return (
    <section className="mb-10 max-w-2xl border-l-2 border-gold-300 bg-secondary-warm p-6">
      <h2 className="text-2xl">{t.gallery.verifyTitle}</h2>
      <p className="mt-2">{t.gallery.verifyText.replace('{email}', email)}</p>
      <p aria-live="polite" className="mt-4">
        {state === 'sent' ? (
          t.gallery.verifySent
        ) : (
          <button
            type="button"
            onClick={resend}
            className="underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-100"
          >
            {t.gallery.verifyResend}
          </button>
        )}
        {state === 'error' && (
          <span className="ml-3 text-red-700">{t.gallery.verifyError}</span>
        )}
      </p>
    </section>
  )
}

export default VerifyEmail
