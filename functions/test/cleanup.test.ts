import { getApps, initializeApp } from 'firebase-admin/app'
import { getFirestore, Timestamp } from 'firebase-admin/firestore'
import { beforeEach, describe, expect, it } from 'vitest'

import { deleteAllByPrefix, dueForCleanup } from '../src/cleanup'

describe.skipIf(!process.env.FIRESTORE_EMULATOR_HOST)('dueForCleanup', () => {
  process.env.METADATA_SERVER_DETECTION = 'none'
  if (!getApps().length) initializeApp({ projectId: 'kliti-web' })
  const db = getFirestore()
  const now = new Date('2026-12-01T00:00:00Z')
  const daysAgo = (days: number) =>
    Timestamp.fromMillis(now.getTime() - days * 86_400_000)

  beforeEach(async () => {
    // only this file's docs: other test files use the same emulator in parallel
    await Promise.all(
      ['old', 'recent', 'cleaned', 'undelivered', 'more'].flatMap((id) => [
        db.doc(`galleries/${id}`).delete(),
        db.doc(`orders/${id}`).delete()
      ])
    )
  })

  it('returns galleries delivered more than 90 days ago and not yet cleaned', async () => {
    await db.doc('galleries/old').set({ deliveredAt: daysAgo(91) })
    await db.doc('galleries/recent').set({ deliveredAt: daysAgo(89) })
    await db
      .doc('galleries/cleaned')
      .set({ deliveredAt: daysAgo(120), previewsDeletedAt: daysAgo(10) })
    await db.doc('galleries/undelivered').set({ status: 'ready' })
    expect(await dueForCleanup(now)).toEqual(['old'])
  })

  it('skips a gallery while the client orders more photos', async () => {
    await db.doc('galleries/more').set({ deliveredAt: daysAgo(91) })
    await db.doc('orders/more').set({ status: 'selected' })
    expect(await dueForCleanup(now)).toEqual([])
    await db.doc('orders/more').set({ status: 'delivered' })
    expect(await dueForCleanup(now)).toEqual(['more'])
  })
})

describe('deleteAllByPrefix', () => {
  it('follows next_cursor until the last page', async () => {
    const calls: Array<string | undefined> = []
    const pages = [{ next_cursor: 'c1' }, {}]
    await deleteAllByPrefix(async (_prefix, { next_cursor }) => {
      calls.push(next_cursor)
      return pages[calls.length - 1]
    }, 'galleries/g/')
    expect(calls).toEqual([undefined, 'c1'])
  })
})
