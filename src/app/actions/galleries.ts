'use server'

import { FieldValue, Timestamp } from 'firebase-admin/firestore'
import type {
  DocumentData,
  QueryDocumentSnapshot
} from 'firebase-admin/firestore'
import { revalidatePath } from 'next/cache'

import { adminDb } from '@/lib/firebase-admin'
import { requireAdmin } from '@/lib/session'
import type { Gallery, Order } from '@/types/gallery'
import type { UserRecord } from '@/types/user'

const toRecord = <T>(
  snap: QueryDocumentSnapshot<DocumentData>,
  idKey: string
) => {
  const data = Object.fromEntries(
    Object.entries(snap.data()).map(([key, value]) => [
      key,
      value instanceof Timestamp ? value.toDate().toISOString() : value
    ])
  )
  return { ...data, [idKey]: snap.id } as T
}

export async function listClients(): Promise<
  { user: UserRecord; gallery: Gallery | null; order: Order | null }[]
> {
  const { photographerId } = await requireAdmin()
  const byPhotographer = (name: string) =>
    adminDb()
      .collection(name)
      .where('photographerId', '==', photographerId)
      .get()
  const [users, galleries, orders] = await Promise.all([
    byPhotographer('users'),
    byPhotographer('galleries'),
    byPhotographer('orders')
  ])

  const galleryByClient = new Map(
    galleries.docs.map((d) => {
      const gallery = toRecord<Gallery>(d, 'id')
      return [gallery.clientUid, gallery]
    })
  )
  const orderByGallery = new Map(
    orders.docs.map((d) => [d.id, toRecord<Order>(d, 'id')])
  )

  return users.docs
    .map((d) => toRecord<UserRecord>(d, 'uid'))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .map((user) => {
      const gallery = galleryByClient.get(user.uid) ?? null
      return {
        user,
        gallery,
        order: (gallery && orderByGallery.get(gallery.id)) || null
      }
    })
}

export async function linkFolder(
  clientUid: string,
  megaNodeId: string,
  megaFolderName: string
): Promise<{ galleryId: string }> {
  const { photographerId } = await requireAdmin()
  const db = adminDb()
  const galleryRef = db.doc(`galleries/${clientUid}`)

  await db.runTransaction(async (tx) => {
    const user = await tx.get(db.doc(`users/${clientUid}`))
    if (!user.exists || user.data()?.photographerId !== photographerId)
      throw new Error('client not found')
    tx.create(galleryRef, {
      photographerId,
      clientUid,
      megaNodeId,
      megaFolderName,
      status: 'processing',
      total: 0,
      done: 0,
      failed: 0,
      createdAt: FieldValue.serverTimestamp()
    })
  })

  revalidatePath('/admin/dashboard')
  return { galleryId: galleryRef.id }
}
