'use client'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useForm } from 'react-hook-form'

import Button from '@/components/ui/button'
import { useAuth } from '@/context/AuthContext'
import { signupSchema, type SignupFormData } from '@/lib/validations/auth'

export default function SignUpForm() {
  const router = useRouter()
  const { signup } = useAuth()
  const [serverError, setServerError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema)
  })

  const onSubmit = async (data: SignupFormData) => {
    setServerError(null)
    setLoading(true)

    const result = await signup(
      data.email,
      data.password,
      data.name,
      data.phone
    )

    if (result.success) {
      router.push('/auth/profile')
    } else {
      setServerError(result.error || 'Sign up failed')
      setLoading(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6 p-6 bg-white shadow-lg rounded-lg max-w-md mx-auto"
    >
      <h1 className="text-3xl font-semibold text-center">Sign Up</h1>

      {serverError && (
        <div
          role="alert"
          className="p-3 bg-red-100 text-red-700 rounded text-center"
        >
          {serverError}
        </div>
      )}

      <div className="space-y-2">
        <label htmlFor="signup-name" className="block font-medium">
          Full Name
        </label>
        <input
          id="signup-name"
          type="text"
          autoComplete="name"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'signup-name-error' : undefined}
          {...register('name')}
          className={`w-full p-3 border rounded-md  ${
            errors.name ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        {errors.name && (
          <p
            id="signup-name-error"
            role="alert"
            className="text-sm text-red-500"
          >
            {errors.name.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <label htmlFor="signup-email" className="block font-medium">
          Email
        </label>
        <input
          id="signup-email"
          type="email"
          autoComplete="email"
          spellCheck={false}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'signup-email-error' : undefined}
          {...register('email')}
          className={`w-full p-3 border rounded-md  ${
            errors.email ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        {errors.email && (
          <p
            id="signup-email-error"
            role="alert"
            className="text-sm text-red-500"
          >
            {errors.email.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <label htmlFor="signup-phone" className="block font-medium">
          Phone Number
        </label>
        <input
          id="signup-phone"
          type="tel"
          autoComplete="tel"
          aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? 'signup-phone-error' : undefined}
          {...register('phone')}
          placeholder="+1234567890"
          className={`w-full p-3 border rounded-md  ${
            errors.phone ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        {errors.phone && (
          <p
            id="signup-phone-error"
            role="alert"
            className="text-sm text-red-500"
          >
            {errors.phone.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <label htmlFor="signup-password" className="block font-medium">
          Password
        </label>
        <input
          id="signup-password"
          type="password"
          autoComplete="new-password"
          aria-invalid={!!errors.password}
          aria-describedby={
            errors.password ? 'signup-password-error' : undefined
          }
          {...register('password')}
          className={`w-full p-3 border rounded-md  ${
            errors.password ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        {errors.password && (
          <p
            id="signup-password-error"
            role="alert"
            className="text-sm text-red-500"
          >
            {errors.password.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <label htmlFor="signup-confirmPassword" className="block font-medium">
          Confirm Password
        </label>
        <input
          id="signup-confirmPassword"
          type="password"
          autoComplete="new-password"
          aria-invalid={!!errors.confirmPassword}
          aria-describedby={
            errors.confirmPassword ? 'signup-confirmPassword-error' : undefined
          }
          {...register('confirmPassword')}
          className={`w-full p-3 border rounded-md  ${
            errors.confirmPassword ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        {errors.confirmPassword && (
          <p
            id="signup-confirmPassword-error"
            role="alert"
            className="text-sm text-red-500"
          >
            {errors.confirmPassword.message}
          </p>
        )}
      </div>

      <Button
        type="submit"
        variant={loading ? 'disabled' : 'primary'}
        fullWidth
      >
        {loading ? 'Signing up…' : 'Sign Up'}
      </Button>
    </form>
  )
}
