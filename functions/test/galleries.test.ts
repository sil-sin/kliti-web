import { getApps, initializeApp } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'
import { beforeEach, describe, expect, it } from 'vitest'

import { hasPhotos, recordPhotoResult, resetForRetry } from '../src/galleries'

describe.skipIf(!process.env.FIRESTORE_EMULATOR_HOST)('galleries', () => {
  process.env.METADATA_SERVER_DETECTION = 'none'
  if (!getApps().length) initializeApp({ projectId: 'kliti-web' })
  const db = getFirestore()
  const preview = { previewPublicId: 'x', width: 1, height: 1 }

  beforeEach(async () => {
    await db.recursiveDelete(db.doc('galleries/g'))
    await db
      .doc('galleries/g')
      .set({ status: 'processing', total: 2, done: 0, failed: 0 })
    await db.doc('galleries/g/photos/p1').set({ status: 'pending' })
    await db.doc('galleries/g/photos/p2').set({ status: 'pending' })
  })

  it('counts each photo once and completes exactly once', async () => {
    expect(await recordPhotoResult('g', 'p1', preview)).toMatchObject({
      complete: false
    })
    expect(await recordPhotoResult('g', 'p1', preview)).toMatchObject({
      complete: false
    })
    expect(await recordPhotoResult('g', 'p2', 'failed')).toMatchObject({
      complete: true
    })
    expect(await recordPhotoResult('g', 'p2', 'failed')).toMatchObject({
      complete: false
    })
    expect((await db.doc('galleries/g').get()).data()).toMatchObject({
      done: 1,
      failed: 1,
      status: 'ready'
    })
    expect((await db.doc('galleries/g/photos/p1').get()).data()).toEqual({
      status: 'done',
      ...preview
    })
    expect((await db.doc('galleries/g/photos/p2').get()).data()).toEqual({
      status: 'failed'
    })
  })

  it('fails the gallery when every photo failed', async () => {
    await recordPhotoResult('g', 'p1', 'failed')
    expect(await recordPhotoResult('g', 'p2', 'failed')).toMatchObject({
      complete: true
    })
    expect((await db.doc('galleries/g').get()).data()).toMatchObject({
      done: 0,
      failed: 2,
      status: 'failed'
    })
  })

  it('completes exactly once when the last photos finish concurrently', async () => {
    const results = await Promise.all([
      recordPhotoResult('g', 'p1', preview),
      recordPhotoResult('g', 'p2', preview)
    ])
    expect(results.filter((result) => result.complete)).toHaveLength(1)
    expect((await db.doc('galleries/g').get()).data()).toMatchObject({
      done: 2,
      failed: 0,
      status: 'ready'
    })
  })

  it('resets failed photos and returns failed and pending ids for retry', async () => {
    await db.doc('galleries/g').update({ total: 3 })
    await db.doc('galleries/g/photos/p3').set({ status: 'pending' })
    await recordPhotoResult('g', 'p1', preview)
    await recordPhotoResult('g', 'p2', 'failed')
    expect((await resetForRetry('g')).sort()).toEqual(['p2', 'p3'])
    expect((await db.doc('galleries/g').get()).data()).toMatchObject({
      total: 3,
      done: 1,
      failed: 0,
      status: 'processing'
    })
    expect((await db.doc('galleries/g/photos/p1').get()).get('status')).toBe(
      'done'
    )
    expect((await db.doc('galleries/g/photos/p2').get()).get('status')).toBe(
      'pending'
    )
  })

  it('keeps a ready gallery ready while failed previews are retried', async () => {
    await recordPhotoResult('g', 'p1', preview)
    await recordPhotoResult('g', 'p2', 'failed')
    expect(await resetForRetry('g')).toEqual(['p2'])
    expect((await db.doc('galleries/g').get()).get('status')).toBe('ready')
    expect(await recordPhotoResult('g', 'p2', preview)).toEqual({
      complete: true,
      wasReady: true
    })
  })

  it('detects a gallery whose listing never wrote photos', async () => {
    expect(await hasPhotos('g')).toBe(true)
    await db.recursiveDelete(db.collection('galleries/g/photos'))
    expect(await hasPhotos('g')).toBe(false)
    expect(await resetForRetry('g')).toEqual([])
  })
})
