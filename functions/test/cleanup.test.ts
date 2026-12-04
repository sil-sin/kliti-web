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
    const existing = await db.collection('galleries').get()
    await Promise.all(existing.docs.map((doc) => doc.ref.delete()))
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
