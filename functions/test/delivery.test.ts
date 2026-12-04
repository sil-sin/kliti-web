import { getApps, initializeApp } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'
import { beforeEach, describe, expect, it } from 'vitest'

import { failDelivery, finishDelivery, planMoves } from '../src/delivery'
import type { TreeNode } from '../src/files'

const file = (nodeId: string, name: string): TreeNode => ({
  nodeId,
  name,
  directory: false
})
const dir = (nodeId: string, name: string, children: TreeNode[]): TreeNode => ({
  nodeId,
  name,
  directory: true,
  children
})
const media = [
  file('1', 'a.jpg'),
  file('2', 'b.jpg'),
  dir('p', 'Party', [file('3', 'film.mp4')])
]

describe('planMoves', () => {
  it('moves chosen images and all videos, skipping what is already in Selected', () => {
    const tree = dir('r', 'Wedding', [
      ...media,
      dir('s', 'Selected', [file('4', 'c.jpg')])
    ])
    expect(planMoves(tree, ['1', '4'])).toEqual({
      selectedFolderId: 's',
      toMove: ['1', '3']
    })
  })

  it('returns no Selected folder when none exists', () => {
    expect(planMoves(dir('r', 'Wedding', media), ['1'])).toEqual({
      selectedFolderId: null,
      toMove: ['1', '3']
    })
  })

  it('ignores a Selected folder that is not a direct child', () => {
    const tree = dir('r', 'Wedding', [
      dir('p', 'Party', [dir('s', 'Selected', [])]),
      file('1', 'a.jpg')
    ])
    expect(planMoves(tree, ['1']).selectedFolderId).toBeNull()
  })
})

describe.skipIf(!process.env.FIRESTORE_EMULATOR_HOST)('delivery', () => {
  process.env.METADATA_SERVER_DETECTION = 'none'
  if (!getApps().length) initializeApp({ projectId: 'kliti-web' })
  const db = getFirestore()

  beforeEach(async () => {
    await db.doc('galleries/d').set({ status: 'ready' })
    await db.doc('orders/d').set({ status: 'paid' })
  })

  it('delivers once, only from paid', async () => {
    expect(await finishDelivery('d', 'https://mega.nz/folder/x#k')).toBe(true)
    expect(await finishDelivery('d', 'https://mega.nz/folder/y#k')).toBe(false)
    expect((await db.doc('orders/d').get()).data()).toEqual({
      status: 'delivered',
      deliveryLink: 'https://mega.nz/folder/x#k'
    })
    expect((await db.doc('galleries/d').get()).get('deliveredAt')).toBeDefined()
  })

  it('does not deliver an order that is not paid', async () => {
    await db.doc('orders/d').update({ status: 'failed' })
    expect(await finishDelivery('d', 'l')).toBe(false)
    expect(
      (await db.doc('galleries/d').get()).get('deliveredAt')
    ).toBeUndefined()
  })

  it('fails a paid order and leaves a delivered one alone', async () => {
    expect(await failDelivery('d')).toBe(true)
    expect((await db.doc('orders/d').get()).get('status')).toBe('failed')
    await db.doc('orders/d').update({ status: 'delivered' })
    expect(await failDelivery('d')).toBe(false)
    expect((await db.doc('orders/d').get()).get('status')).toBe('delivered')
  })
})
