'use client'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useForm } from 'react-hook-form'

import Button from '@/components/ui/button'
import { useAuth } from '@/context/AuthContext'
import { loginSchema, type LoginFormData } from '@/lib/validations/auth'

export default function LoginForm() {
  const router = useRouter()
  const { login } = useAuth()
  const [serverError, setServerError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema)
  })

  const onSubmit = async (data: LoginFormData) => {
    setServerError(null)
    setLoading(true)

    const result = await login(data.email, data.password)

    if (result.success) {
      router.push('/auth/profile')
    } else {
      setServerError(result.error || 'Login failed')
      setLoading(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6 p-6 bg-white shadow-lg rounded-lg max-w-md mx-auto"
    >
      <h1 className="text-3xl font-semibold text-center">Log In</h1>

      {serverError && (
        <div
          role="alert"
          className="p-3 bg-red-100 text-red-700 rounded text-center"
        >
          Login failed. Please check your email and password and try again.
        </div>
      )}

      <div className="space-y-2">
        <label htmlFor="login-email" className="block font-medium">
          Email
        </label>
        <input
          id="login-email"
          type="email"
          autoComplete="email"
          spellCheck={false}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'login-email-error' : undefined}
          {...register('email')}
          className={`w-full p-3 border rounded-md ${
            errors.email ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        {errors.email && (
          <p
            id="login-email-error"
            role="alert"
            className="text-sm text-red-500"
          >
            {errors.email.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <label htmlFor="login-password" className="block font-medium">
          Password
        </label>
        <input
          id="login-password"
          type="password"
          autoComplete="current-password"
          aria-invalid={!!errors.password}
          aria-describedby={
            errors.password ? 'login-password-error' : undefined
          }
          {...register('password')}
          className={`w-full p-3 border rounded-md  ${
            errors.password ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        {errors.password && (
          <p
            id="login-password-error"
            role="alert"
            className="text-sm text-red-500"
          >
            {errors.password.message}
          </p>
        )}
      </div>

      <Button
        type="submit"
        variant={loading ? 'disabled' : 'primary'}
        fullWidth
      >
        {loading ? 'Logging in…' : 'Log In'}
      </Button>
    </form>
  )
}
