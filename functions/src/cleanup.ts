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
  return snapshot.docs
    .filter((doc) => !doc.get('previewsDeletedAt'))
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
