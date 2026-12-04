import type { Photo } from '@/types/gallery'

export type SelectionError = 'empty' | 'unknown_photo' | 'duplicate'
export type SubmitError =
  | SelectionError
  | 'forbidden'
  | 'not_ready'
  | 'already_ordered'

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
