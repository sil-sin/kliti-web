'use client'
import { applyActionCode } from 'firebase/auth'
import { useRouter, useSearchParams } from 'next/navigation'
import { FC, useEffect, useState } from 'react'

import { auth } from '@/lib/firebase'

const VerifyEmail: FC = () => {
  const router = useRouter()
  const [verified, setVerified] = useState(false)
  const [failure, setFailure] = useState('')
  const actionCode = useSearchParams().get('oobCode')
  const error = actionCode ? failure : 'Invalid verification link.'
  useEffect(() => {
    if (!actionCode) return
    applyActionCode(auth, actionCode)
      .then(() => setVerified(true))
      .catch((error) => setFailure(error.message))
  }, [actionCode])

  if (verified) {
    return (
      <div>
        <h1>Email verified successfully!</h1>
        <p>You can now access your profile.</p>
        <button onClick={() => router.push('/auth/profile')}>
          Go to Profile
        </button>
      </div>
    )
  }

  if (error) {
    return (
      <div>
        <h1>Error:</h1>
        <p>{error}</p>
      </div>
    )
  }

  return (
    <div>
      <h1>Verifying Email...</h1>
    </div>
  )
}

export default VerifyEmail
