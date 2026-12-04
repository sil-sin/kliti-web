import { beforeEach, describe, expect, it, vi } from 'vitest'

import { ensureUserRecord } from '@/app/actions/users'
import { adminDb } from '@/lib/firebase-admin'
import { sendMail } from '@/lib/mail'
import { requireUser } from '@/lib/session'

vi.mock('@/lib/session', () => ({
  requireUser: vi.fn(async () => ({ uid: 'u1', email: 'ana@example.com' }))
}))
vi.mock('@/lib/mail', async (importActual) => ({
  ...(await importActual<typeof import('@/lib/mail')>()),
  sendMail: vi.fn(async () => {})
}))

beforeEach(async () => {
  vi.stubEnv('PHOTOGRAPHER_ID', 'p1')
  vi.stubEnv('ADMIN_EMAIL', 'admin@example.com')
  vi.stubEnv('NEXT_PUBLIC_APP_URL', 'https://app.test')
  vi.mocked(sendMail).mockClear()
  await adminDb().doc('users/u1').delete()
})

describe('ensureUserRecord', () => {
  it('creates users/{uid} once and emails admin once', async () => {
    await ensureUserRecord({ name: 'Ana', phone: '+355' })
    await ensureUserRecord({ name: 'Ana', phone: '+355' })
    expect((await adminDb().doc('users/u1').get()).data()).toMatchObject({
      photographerId: 'p1',
      name: 'Ana',
      email: 'ana@example.com',
      phone: '+355'
    })
    expect(sendMail).toHaveBeenCalledTimes(1)
    expect(sendMail).toHaveBeenCalledWith(
      'admin@example.com',
      'New client: Ana',
      expect.objectContaining({
        html: expect.stringContaining('https://app.test/admin/dashboard')
      })
    )
  })

  it('escapes html in the email body', async () => {
    await ensureUserRecord({ name: '<b>x</b>', phone: '1' })
    const body = vi.mocked(sendMail).mock.calls[0][2] as { html: string }
    expect(body.html).not.toContain('<b>x</b>')
    expect(body.html).toContain('&lt;b&gt;x&lt;/b&gt;')
  })

  it('still resolves when the admin email fails', async () => {
    vi.mocked(sendMail).mockRejectedValueOnce(new Error('smtp down'))
    vi.spyOn(console, 'error').mockImplementation(() => {})
    await expect(ensureUserRecord({ name: 'Ana' })).resolves.toEqual({
      created: true
    })
    expect((await adminDb().doc('users/u1').get()).exists).toBe(true)
  })

  it('skips the record for an admin session', async () => {
    vi.mocked(requireUser).mockResolvedValueOnce({
      uid: 'u1',
      email: 'ana@example.com',
      role: 'admin'
    })
    await expect(ensureUserRecord({ name: 'Ana' })).resolves.toEqual({
      created: false
    })
    expect((await adminDb().doc('users/u1').get()).exists).toBe(false)
    expect(sendMail).not.toHaveBeenCalled()
  })
})
