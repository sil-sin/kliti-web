import { Timestamp } from 'firebase-admin/firestore'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import {
  markPaid,
  resetOrder,
  retryDelivery,
  submitOrder
} from '@/app/actions/orders'
import { adminDb } from '@/lib/firebase-admin'
import { sendMail } from '@/lib/mail'
import { purchasedIds, validateSelection } from '@/lib/orders'
import { requireUser } from '@/lib/session'

vi.mock('@/lib/session', () => ({
  requireUser: vi.fn(async () => ({ uid: 'g', email: 'a@x.com' })),
  requireAdmin: vi.fn(async () => ({
    uid: 'admin',
    email: 'admin@example.com',
    role: 'admin',
    photographerId: 'pg1'
  }))
}))
vi.mock('@/lib/mail', async (importActual) => ({
  ...(await importActual<typeof import('@/lib/mail')>()),
  sendMail: vi.fn(async () => {})
}))
vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }))

const photos = [
  { id: 'p1', status: 'done' as const },
  { id: 'p2', status: 'done' as const },
  { id: 'p3', status: 'failed' as const }
]

describe('validateSelection', () => {
  it('flags empty, unknown, failed and duplicate ids', () => {
    expect(validateSelection([], photos)).toBe('empty')
    expect(validateSelection(['x'], photos)).toBe('unknown_photo')
    expect(validateSelection(['p3'], photos)).toBe('unknown_photo')
    expect(validateSelection(['p1', 'p1'], photos)).toBe('duplicate')
    expect(validateSelection(['p1', 'p2'], photos)).toBeNull()
  })
})

describe('purchasedIds', () => {
  it('counts delivered rounds only', () => {
    expect(purchasedIds(undefined)).toEqual([])
    expect(purchasedIds({ status: 'selected', photoIds: ['p1'] })).toEqual([])
    // an order delivered before rounds existed
    expect(purchasedIds({ status: 'delivered', photoIds: ['p1'] })).toEqual([
      'p1'
    ])
    const round2 = { deliveredPhotoIds: ['p1'], photoIds: ['p2'] }
    expect(purchasedIds({ ...round2, status: 'paid' })).toEqual(['p1'])
    expect(purchasedIds({ ...round2, status: 'delivered' })).toEqual([
      'p1',
      'p2'
    ])
  })
})

const clear = async (name: string) => {
  const snap = await adminDb()
    .collection(name)
    .where('photographerId', 'in', ['pg1', 'pg2'])
    .get()
  await Promise.all(snap.docs.map((d) => d.ref.delete()))
}

const seedOrder = (
  status: string,
  photographerId = 'pg1',
  extra: Record<string, unknown> = {}
) =>
  adminDb()
    .doc('orders/g')
    .set({
      photographerId,
      galleryId: 'g',
      clientUid: 'g',
      photoIds: ['p1'],
      format: 'digital',
      status,
      createdAt: Timestamp.now(),
      ...extra
    })

beforeEach(async () => {
  vi.stubEnv('ADMIN_EMAIL', 'admin@example.com')
  vi.mocked(sendMail).mockClear()
  vi.mocked(requireUser).mockResolvedValue({ uid: 'g', email: 'a@x.com' })
  await Promise.all(['users', 'galleries', 'orders'].map(clear))
  const db = adminDb()
  await db.doc('users/g').set({
    photographerId: 'pg1',
    name: 'Ana <b>',
    email: 'a@x.com',
    phone: '1',
    createdAt: Timestamp.now()
  })
  await db.doc('galleries/g').set({
    photographerId: 'pg1',
    clientUid: 'g',
    status: 'ready',
    total: 3,
    done: 2,
    failed: 1,
    createdAt: Timestamp.now()
  })
  const photo = (id: string, status: string) =>
    db
      .doc(`galleries/g/photos/${id}`)
      .set({ photographerId: 'pg1', fileName: `${id}.jpg`, path: id, status })
  await Promise.all([
    photo('p1', 'done'),
    photo('p2', 'done'),
    photo('p3', 'failed')
  ])
})

describe('submitOrder', () => {
  it('creates a selected order and emails admin', async () => {
    expect(await submitOrder('g', ['p1', 'p2'], 'print')).toEqual({
      orderId: 'g'
    })
    expect((await adminDb().doc('orders/g').get()).data()).toMatchObject({
      photographerId: 'pg1',
      clientUid: 'g',
      galleryId: 'g',
      photoIds: ['p1', 'p2'],
      format: 'print',
      status: 'selected'
    })
    expect(sendMail).toHaveBeenCalledTimes(1)
    expect(vi.mocked(sendMail).mock.calls[0][1]).toContain('2 photos (print)')
  })

  it('rejects gallery of another client', async () => {
    vi.mocked(requireUser).mockResolvedValue({ uid: 'b', email: 'b@x.com' })
    expect(await submitOrder('g', ['p1'], 'digital')).toEqual({
      error: 'forbidden'
    })
    expect((await adminDb().doc('orders/g').get()).exists).toBe(false)
  })

  it('rejects when gallery is not ready', async () => {
    await adminDb().doc('galleries/g').update({ status: 'processing' })
    expect(await submitOrder('g', ['p1'], 'digital')).toEqual({
      error: 'not_ready'
    })
  })

  it('rejects invalid selections and a second order', async () => {
    expect(await submitOrder('g', [], 'digital')).toEqual({ error: 'empty' })
    expect(await submitOrder('g', ['p3'], 'digital')).toEqual({
      error: 'unknown_photo'
    })
    expect(await submitOrder('g', ['p1', 'p1'], 'digital')).toEqual({
      error: 'duplicate'
    })
    await submitOrder('g', ['p1'], 'digital')
    expect(await submitOrder('g', ['p2'], 'digital')).toEqual({
      error: 'already_ordered'
    })
  })

  it('starts another round after delivery, keeping the link', async () => {
    await seedOrder('delivered', 'pg1', {
      deliveryLink: 'https://mega.nz/x',
      paidAt: Timestamp.now(),
      paidBy: 'admin'
    })
    expect(await submitOrder('g', ['p2'], 'print')).toEqual({ orderId: 'g' })
    const order = (await adminDb().doc('orders/g').get()).data()
    expect(order).not.toHaveProperty('paidAt')
    expect(order).not.toHaveProperty('paidBy')
    expect(order).toMatchObject({
      photoIds: ['p2'],
      deliveredPhotoIds: ['p1'],
      deliveryLink: 'https://mega.nz/x',
      format: 'print',
      status: 'selected'
    })
    expect(vi.mocked(sendMail).mock.calls[0][1]).toContain('1 more photos')
  })

  it('rejects photos already bought and expired previews', async () => {
    await seedOrder('delivered')
    expect(await submitOrder('g', ['p1', 'p2'], 'digital')).toEqual({
      error: 'already_bought'
    })
    await adminDb()
      .doc('galleries/g')
      .update({ previewsDeletedAt: Timestamp.now() })
    expect(await submitOrder('g', ['p2'], 'digital')).toEqual({
      error: 'expired'
    })
  })

  it('two concurrent submits create one order', async () => {
    const r = await Promise.allSettled([
      submitOrder('g', ['p1'], 'digital'),
      submitOrder('g', ['p1'], 'digital')
    ])
    const values = r.map((x) => (x.status === 'fulfilled' ? x.value : null))
    expect(values.filter((v) => v && 'orderId' in v)).toHaveLength(1)
    expect(values.filter((v) => v && 'error' in v)).toEqual([
      { error: 'already_ordered' }
    ])
  })
})

describe('admin order actions', () => {
  const status = async () =>
    (await adminDb().doc('orders/g').get()).data()?.status

  it('markPaid only from selected', async () => {
    await seedOrder('selected')
    await markPaid('g')
    expect((await adminDb().doc('orders/g').get()).data()).toMatchObject({
      status: 'paid',
      paidBy: 'admin'
    })
    await expect(markPaid('g')).rejects.toThrow()
  })

  it('resetOrder only from selected', async () => {
    await seedOrder('selected')
    await resetOrder('g')
    expect((await adminDb().doc('orders/g').get()).exists).toBe(false)
    await seedOrder('paid')
    await expect(resetOrder('g')).rejects.toThrow()
    expect(await status()).toBe('paid')
  })

  it('resetOrder on a later round goes back to delivered', async () => {
    await seedOrder('selected', 'pg1', {
      photoIds: ['p2'],
      deliveredPhotoIds: ['p1'],
      deliveryLink: 'https://mega.nz/x'
    })
    await resetOrder('g')
    expect((await adminDb().doc('orders/g').get()).data()).toMatchObject({
      status: 'delivered',
      photoIds: [],
      deliveredPhotoIds: ['p1'],
      deliveryLink: 'https://mega.nz/x'
    })
  })

  it('retryDelivery only from failed', async () => {
    await seedOrder('selected')
    await expect(retryDelivery('g')).rejects.toThrow()
    await seedOrder('failed')
    await retryDelivery('g')
    expect(await status()).toBe('paid')
  })

  it('rejects orders of another photographer', async () => {
    await seedOrder('selected', 'pg2')
    await expect(markPaid('g')).rejects.toThrow()
    await expect(resetOrder('g')).rejects.toThrow()
  })
})
