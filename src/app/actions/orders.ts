'use server'

import { FieldValue } from 'firebase-admin/firestore'
import { revalidatePath } from 'next/cache'

import { adminDb } from '@/lib/firebase-admin'
import { escapeHtml, sendMail } from '@/lib/mail'
import { purchasedIds, validateSelection, type SubmitError } from '@/lib/orders'
import { requireAdmin, requireUser } from '@/lib/session'
import type { Format, OrderStatus } from '@/types/gallery'

const formats: Format[] = ['digital', 'print', 'cd']

const revalidateOrders = () => {
  revalidatePath('/gallery')
  revalidatePath('/admin/dashboard')
}

export async function submitOrder(
  galleryId: string,
  photoIds: string[],
  format: Format
): Promise<{ orderId: string } | { error: SubmitError }> {
  const { uid, email } = await requireUser()
  if (!formats.includes(format)) throw new Error('invalid_format')
  const db = adminDb()
  const galleryRef = db.doc(`galleries/${galleryId}`)
  const orderRef = db.doc(`orders/${galleryId}`)

  const result = await db.runTransaction(async (tx) => {
    const [gallery, order, user] = await Promise.all([
      tx.get(galleryRef),
      tx.get(orderRef),
      tx.get(db.doc(`users/${uid}`))
    ])
    const data = gallery.data()
    if (!data || data.clientUid !== uid) return { error: 'forbidden' as const }
    if (data.status !== 'ready') return { error: 'not_ready' as const }
    if (data.previewsDeletedAt) return { error: 'expired' as const }
    const previous = order.data()
    if (previous && previous.status !== 'delivered')
      return { error: 'already_ordered' as const }
    const bought = purchasedIds(previous)
    if (photoIds.some((id) => bought.includes(id)))
      return { error: 'already_bought' as const }
    const photos = photoIds.length
      ? await tx.getAll(
          ...photoIds.map((id) => galleryRef.collection('photos').doc(id))
        )
      : []
    const invalid = validateSelection(
      photoIds,
      photos.map((d) => ({ id: d.id, status: d.data()?.status }))
    )
    if (invalid) return { error: invalid }
    // A delivered order starts another round: same doc, so the delivery link stays
    if (previous)
      tx.update(orderRef, {
        photoIds,
        deliveredPhotoIds: bought,
        format,
        status: 'selected',
        selectedAt: FieldValue.serverTimestamp(),
        paidAt: FieldValue.delete(),
        paidBy: FieldValue.delete()
      })
    else
      tx.create(orderRef, {
        photographerId: data.photographerId,
        galleryId,
        clientUid: uid,
        photoIds,
        format,
        status: 'selected',
        createdAt: FieldValue.serverTimestamp()
      })
    return { name: String(user.data()?.name || email), more: !!previous }
  })
  if (result.error) return { error: result.error }
  const name = result.name ?? email
  const summary = `${photoIds.length}${result.more ? ' more' : ''} photos (${format})`

  try {
    await sendMail(process.env.ADMIN_EMAIL, `${name} picked ${summary}`, {
      text: `${name} picked ${summary}`,
      html: `<p>${escapeHtml(name)} picked ${summary}</p>`
    })
  } catch (error) {
    console.error('Admin notification failed:', error)
  }

  revalidateOrders()
  return { orderId: galleryId }
}

const changeOrder = async (
  orderId: string,
  from: OrderStatus,
  apply: (
    tx: FirebaseFirestore.Transaction,
    ref: FirebaseFirestore.DocumentReference,
    adminUid: string,
    order: FirebaseFirestore.DocumentData
  ) => void
) => {
  const { uid, photographerId } = await requireAdmin()
  const db = adminDb()
  const ref = db.doc(`orders/${orderId}`)
  await db.runTransaction(async (tx) => {
    const order = (await tx.get(ref)).data()
    if (!order || order.photographerId !== photographerId)
      throw new Error('order not found')
    if (order.status !== from) throw new Error('invalid_status')
    apply(tx, ref, uid, order)
  })
  revalidateOrders()
}

export async function markPaid(orderId: string) {
  await changeOrder(orderId, 'selected', (tx, ref, uid) =>
    tx.update(ref, {
      status: 'paid',
      paidAt: FieldValue.serverTimestamp(),
      paidBy: uid
    })
  )
}

export async function resetOrder(orderId: string) {
  await changeOrder(orderId, 'selected', (tx, ref, _, order) =>
    // a later round falls back to the delivered order instead of losing it
    order.deliveredPhotoIds?.length
      ? tx.update(ref, { status: 'delivered', photoIds: [] })
      : tx.delete(ref)
  )
}

export async function deliverOrder(orderId: string, deliveryLink: string) {
  const link = deliveryLink.trim()
  if (!link.startsWith('https://mega.nz/')) throw new Error('invalid_link')
  await changeOrder(orderId, 'moved', (tx, ref) => {
    tx.update(ref, { status: 'delivered', deliveryLink: link })
    tx.update(adminDb().doc(`galleries/${orderId}`), {
      deliveredAt: FieldValue.serverTimestamp()
    })
  })
  const client = await adminDb().doc(`users/${orderId}`).get()
  const appUrl = process.env.NEXT_PUBLIC_APP_URL
  try {
    await sendMail(client.get('email'), 'Your photos are ready to download', {
      text: `Your photos are ready. Download them here: ${link}\n\nMega lets you download everything as a zip.\n\nYou can also find the link at ${appUrl}/gallery`,
      html: `<p>Your photos are ready. <a href="${escapeHtml(link)}">Download them here</a>.</p><p>Mega lets you download everything as a zip.</p><p>You can also find the link at <a href="${appUrl}/gallery">${appUrl}/gallery</a>.</p>`
    })
  } catch (error) {
    console.error('Client notification failed:', error)
  }
}

export async function retryDelivery(orderId: string) {
  await changeOrder(orderId, 'failed', (tx, ref) =>
    tx.update(ref, { status: 'paid' })
  )
}
