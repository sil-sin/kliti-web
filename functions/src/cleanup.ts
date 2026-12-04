import { v2 as cloudinary } from 'cloudinary'
import { FieldValue, getFirestore, Timestamp } from 'firebase-admin/firestore'
import { onSchedule } from 'firebase-functions/v2/scheduler'

import { CLOUDINARY_API_SECRET, configureCloudinary, REGION } from './config'

const RETENTION_DAYS = 90

export const dueForCleanup = async (now: Date) => {
  const cutoff = Timestamp.fromMillis(
    now.getTime() - RETENTION_DAYS * 86_400_000
  )
  const snapshot = await getFirestore()
    .collection('galleries')
    .where('deliveredAt', '<', cutoff)
    .get()
  const due = snapshot.docs.filter((doc) => !doc.get('previewsDeletedAt'))
  if (!due.length) return []
  // a client may be buying more photos; the next delivery restarts the window
  const orders = await getFirestore().getAll(
    ...due.map((doc) => getFirestore().doc(`orders/${doc.id}`))
  )
  return due
    .filter((_, i) => (orders[i].get('status') ?? 'delivered') === 'delivered')
    .map((doc) => doc.id)
}

export const deleteAllByPrefix = async (
  deleteByPrefix: (
    prefix: string,
    options: { next_cursor?: string }
  ) => Promise<{ next_cursor?: string }>,
  prefix: string
) => {
  let next_cursor: string | undefined
  do {
    ;({ next_cursor } = await deleteByPrefix(prefix, { next_cursor }))
  } while (next_cursor)
}

export const cleanupPreviews = onSchedule(
  {
    schedule: 'every day 03:00',
    timeZone: 'Europe/Tirane',
    region: REGION,
    secrets: [CLOUDINARY_API_SECRET]
  },
  async () => {
    configureCloudinary()
    for (const gid of await dueForCleanup(new Date())) {
      try {
        await deleteAllByPrefix(
          cloudinary.api.delete_resources_by_prefix,
          `galleries/${gid}/`
        )
        await getFirestore()
          .doc(`galleries/${gid}`)
          .update({ previewsDeletedAt: FieldValue.serverTimestamp() })
      } catch (error) {
        console.error(`cleanupPreviews failed for ${gid}`, error)
      }
    }
  }
)
