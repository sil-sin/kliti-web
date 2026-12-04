import { Timestamp } from 'firebase-admin/firestore'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { linkFolder, listClients } from '@/app/actions/galleries'
import { adminDb } from '@/lib/firebase-admin'

vi.mock('@/lib/session', () => ({
  requireAdmin: vi.fn(async () => ({
    uid: 'admin',
    email: 'admin@example.com',
    role: 'admin',
    photographerId: 'pg1'
  }))
}))
vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }))

const clear = async (name: string) => {
  const snap = await adminDb()
    .collection(name)
    .where('photographerId', 'in', ['pg1', 'pg2'])
    .get()
  await Promise.all(snap.docs.map((d) => d.ref.delete()))
}

beforeEach(async () => {
  await Promise.all(['users', 'galleries', 'orders'].map(clear))
  await adminDb()
    .doc('users/ga')
    .set({
      photographerId: 'pg1',
      name: 'Ana',
      email: 'a@x.com',
      phone: '1',
      createdAt: Timestamp.fromDate(new Date('2026-01-01'))
    })
  await adminDb()
    .doc('users/gb')
    .set({
      photographerId: 'pg2',
      name: 'Bea',
      email: 'b@x.com',
      phone: '2',
      createdAt: Timestamp.fromDate(new Date('2026-01-02'))
    })
})

describe('linkFolder', () => {
  it('links once', async () => {
    const { galleryId } = await linkFolder('ga', 'n1', 'Ana')
    expect(
      (await adminDb().doc(`galleries/${galleryId}`).get()).data()
    ).toMatchObject({
      photographerId: 'pg1',
      clientUid: 'ga',
      megaNodeId: 'n1',
      megaFolderName: 'Ana',
      status: 'processing',
      total: 0,
      done: 0,
      failed: 0
    })
    await expect(linkFolder('ga', 'n2', 'Ana')).rejects.toThrow()
  })

  it('rejects client of other photographer', async () => {
    await expect(linkFolder('gb', 'n1', 'Bea')).rejects.toThrow()
  })

  it('allows only one concurrent link per client', async () => {
    const results = await Promise.allSettled([
      linkFolder('ga', 'n1', 'Ana'),
      linkFolder('ga', 'n2', 'Ana')
    ])
    expect(results.filter((r) => r.status === 'fulfilled')).toHaveLength(1)
  })

  it('rejects missing client', async () => {
    await expect(linkFolder('zz', 'n1', 'X')).rejects.toThrow()
  })
})

describe('listClients', () => {
  it('returns own clients with gallery and order, ISO dates', async () => {
    const { galleryId } = await linkFolder('ga', 'n1', 'Ana')
    await adminDb().doc(`orders/${galleryId}`).set({
      photographerId: 'pg1',
      galleryId,
      clientUid: 'ga',
      photoIds: [],
      format: 'digital',
      status: 'selected',
      createdAt: Timestamp.now()
    })
    const clients = await listClients()
    expect(clients).toHaveLength(1)
    expect(clients[0].user).toMatchObject({
      uid: 'ga',
      createdAt: '2026-01-01T00:00:00.000Z'
    })
    expect(clients[0].gallery).toMatchObject({
      id: galleryId,
      status: 'processing'
    })
    expect(typeof clients[0].gallery?.createdAt).toBe('string')
    expect(clients[0].order).toMatchObject({
      id: galleryId,
      status: 'selected'
    })
  })

  it('never returns other photographers data', async () => {
    await adminDb().doc('galleries/gb').set({
      photographerId: 'pg2',
      clientUid: 'gb',
      status: 'ready',
      total: 1,
      done: 1,
      failed: 0,
      createdAt: Timestamp.now()
    })
    await adminDb().doc('orders/gb').set({
      photographerId: 'pg2',
      galleryId: 'gb',
      clientUid: 'gb',
      status: 'paid',
      createdAt: Timestamp.now()
    })
    const clients = await listClients()
    expect(clients.map((c) => c.user.uid)).toEqual(['ga'])
    expect(clients[0].gallery).toBeNull()
    expect(clients[0].order).toBeNull()
  })
})
