'use client'
import { FC, useEffect, useState } from 'react'
import { applyActionCode } from 'firebase/auth'
import { useRouter } from 'next/navigation'
import { auth } from '@/lib/firebase'

const VerifyEmail: FC = () => {
  const router = useRouter()
  const [verified, setVerified] = useState(false)
  const [error, setError] = useState('')
  useEffect(() => {
    const queryParams = new URLSearchParams(window.location.search)
    const actionCode = queryParams.get('oobCode')
    if (actionCode) {
      applyActionCode(auth, actionCode)
        .then(() => {
          setVerified(true)
        })
        .catch((error) => {
          setError(error.message)
        })
    } else {
      setError('Invalid verification link.')
    }
  }, [])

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
