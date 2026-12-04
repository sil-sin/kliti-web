import type { Order, Photo } from '@/types/gallery'

// Same as RETENTION_DAYS in functions/src/cleanup.ts: previews are deleted this long after the last delivery
export const PREVIEW_DAYS = 90

export type SelectionError = 'empty' | 'unknown_photo' | 'duplicate'
export type SubmitError =
  | SelectionError
  | 'forbidden'
  | 'not_ready'
  | 'already_ordered'
  | 'already_bought'
  | 'expired'

// Photos the client has received; an order delivered before rounds existed has no deliveredPhotoIds
export const purchasedIds = (
  order?: Partial<Pick<Order, 'status' | 'photoIds' | 'deliveredPhotoIds'>>
) => [
  ...new Set([
    ...(order?.deliveredPhotoIds ?? []),
    ...(order?.status === 'delivered' ? (order.photoIds ?? []) : [])
  ])
]

export const validateSelection = (
  photoIds: string[],
  photos: Pick<Photo, 'id' | 'status'>[]
): SelectionError | null => {
  if (photoIds.length === 0) return 'empty'
  if (new Set(photoIds).size !== photoIds.length) return 'duplicate'
  const done = new Set(
    photos.filter((p) => p.status === 'done').map((p) => p.id)
  )
  return photoIds.every((id) => done.has(id)) ? null : 'unknown_photo'
}
