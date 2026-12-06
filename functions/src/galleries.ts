import { v2 as cloudinary, type UploadApiResponse } from 'cloudinary'
import {
  FieldValue,
  getFirestore,
  type DocumentSnapshot
} from 'firebase-admin/firestore'
import { getFunctions } from 'firebase-admin/functions'
import { onDocumentCreated } from 'firebase-functions/v2/firestore'
import { HttpsError, onCall } from 'firebase-functions/v2/https'
import { onTaskDispatched } from 'firebase-functions/v2/tasks'

import {
  ADMIN_EMAIL,
  CLOUDINARY_API_SECRET,
  configureCloudinary,
  MEGA_SESSION,
  NEXT_PUBLIC_APP_URL,
  REGION,
  TASKS_REGION,
  SMTP_CONNECTION_URI
} from './config'
import { collectFiles, isImage } from './files'
import { sendMail } from './mail'
import { findNode, toTree, withMega } from './mega'
import { chunk, renderPreview } from './previews'

type Preview = { previewPublicId: string; width: number; height: number }

const MAX_ATTEMPTS = 3

export const notify = (to: string | undefined, subject: string, body: string) =>
  sendMail(to, subject, body).catch((error) =>
    console.error(`Email "${subject}" failed:`, error)
  )

export const enqueuePreviews = async (gid: string, photoIds: string[]) => {
  const queue = getFunctions().taskQueue(
    `locations/${TASKS_REGION}/functions/makePreviews`
  )
  await Promise.all(
    chunk(photoIds, 25).map((ids) => queue.enqueue({ gid, photoIds: ids }))
  )
}

export const recordPhotoResult = (
  gid: string,
  photoId: string,
  result: Preview | 'failed'
) => {
  const db = getFirestore()
  const galleryRef = db.doc(`galleries/${gid}`)
  const photoRef = galleryRef.collection('photos').doc(photoId)
  return db.runTransaction(async (tx) => {
    const [photo, gallery] = await tx.getAll(photoRef, galleryRef)
    const wasReady = gallery.get('status') === 'ready'
    if (photo.get('status') !== 'pending') return { complete: false, wasReady }
    const isFailed = result === 'failed'
    const done = (gallery.get('done') ?? 0) + (isFailed ? 0 : 1)
    const failed = (gallery.get('failed') ?? 0) + (isFailed ? 1 : 0)
    const complete = done + failed === gallery.get('total')
    tx.update(
      photoRef,
      isFailed ? { status: 'failed' } : { status: 'done', ...result }
    )
    tx.update(galleryRef, {
      done,
      failed,
      ...(complete && { status: done === 0 ? 'failed' : 'ready' })
    })
    return { complete, wasReady }
  })
}

export const listAndEnqueue = async (gallery: DocumentSnapshot) => {
  const { megaNodeId, megaFolderName, photographerId } = gallery.data()!
  try {
    const images = await withMega(async (storage) =>
      collectFiles(toTree(findNode(storage, megaNodeId)), isImage)
    )
    await gallery.ref.update({
      total: images.length,
      ...(!images.length && { status: 'failed' })
    })
    if (!images.length) {
      await notify(
        ADMIN_EMAIL.value(),
        `No images found in ${megaFolderName}`,
        `No images found in ${megaFolderName}`
      )
      return
    }
    const db = getFirestore()
    const photos = gallery.ref.collection('photos')
    const photoIds: string[] = []
    for (const batchImages of chunk(images, 500)) {
      const batch = db.batch()
      for (const { nodeId, name, path } of batchImages) {
        const ref = photos.doc()
        photoIds.push(ref.id)
        batch.set(ref, {
          photographerId,
          megaNodeId: nodeId,
          fileName: name,
          path,
          status: 'pending'
        })
      }
      await batch.commit()
    }
    await enqueuePreviews(gallery.id, photoIds)
  } catch (error) {
    console.error(`Listing failed for ${gallery.id}:`, error)
    // drop half-written photos, so a retry lists the folder again instead of waiting on a total it can't reach
    await getFirestore().recursiveDelete(gallery.ref.collection('photos'))
    await gallery.ref.update({ status: 'failed' })
    await notify(
      ADMIN_EMAIL.value(),
      `Gallery failed: ${megaFolderName}`,
      `Could not list the photos of ${megaFolderName}: ${error}`
    )
  }
}

export const onGalleryCreated = onDocumentCreated(
  {
    document: 'galleries/{gid}',
    region: REGION,
    memory: '1GiB',
    timeoutSeconds: 540,
    secrets: [MEGA_SESSION, SMTP_CONNECTION_URI]
  },
  async (event) => {
    const gallery = event.data
    if (!gallery) return
    const claimed = await getFirestore().runTransaction(async (tx) => {
      if ((await tx.get(gallery.ref)).get('listedAt')) return false
      tx.update(gallery.ref, { listedAt: FieldValue.serverTimestamp() })
      return true
    })
    if (claimed) await listAndEnqueue(gallery)
  }
)

const uploadPreview = (buffer: Buffer, publicId: string) =>
  new Promise<UploadApiResponse>((resolve, reject) =>
    cloudinary.uploader
      .upload_stream(
        { public_id: publicId, overwrite: true, resource_type: 'image' },
        (error, result) => (result ? resolve(result) : reject(error))
      )
      .end(buffer)
  )

// a retry on a ready gallery only tells the admin; the client already got the email
const notifyComplete = async (gid: string, wasReady: boolean) => {
  const db = getFirestore()
  const gallery = (await db.doc(`galleries/${gid}`).get()).data()!
  const { megaFolderName, status, done, failed, total } = gallery
  if (status === 'ready' && !wasReady) {
    const client = await db.doc(`users/${gallery.clientUid}`).get()
    await notify(
      client.get('email'),
      'Your photos are ready',
      `Your photos are ready. View them at ${NEXT_PUBLIC_APP_URL.value()}/gallery`
    )
  }
  const failedNote = failed > 0 ? ` ${failed} failed.` : ''
  await notify(
    ADMIN_EMAIL.value(),
    `Gallery ${status}: ${megaFolderName}`,
    `${done} of ${total} previews ready for ${megaFolderName}.${failedNote}`
  )
}

export const makePreviews = onTaskDispatched<{
  gid: string
  photoIds: string[]
}>(
  {
    region: TASKS_REGION,
    retryConfig: { maxAttempts: MAX_ATTEMPTS },
    rateLimits: { maxConcurrentDispatches: 5 },
    memory: '2GiB',
    timeoutSeconds: 1800,
    secrets: [MEGA_SESSION, CLOUDINARY_API_SECRET, SMTP_CONNECTION_URI]
  },
  async ({ data: { gid, photoIds }, retryCount }) => {
    configureCloudinary()
    const db = getFirestore()
    const photos = db.collection(`galleries/${gid}/photos`)
    const pending = (
      await db.getAll(...photoIds.map((id) => photos.doc(id)))
    ).filter((photo) => photo.get('status') === 'pending')
    if (!pending.length) return
    let complete = false
    let wasReady = false
    let firstError: unknown
    const record = async (photoId: string, result: Preview | 'failed') => {
      const recorded = await recordPhotoResult(gid, photoId, result)
      if (recorded.complete) ({ complete, wasReady } = recorded)
    }
    try {
      await withMega(async (storage) => {
        for (const photo of pending) {
          let result: Preview | 'failed'
          try {
            const original = await findNode(
              storage,
              photo.get('megaNodeId')
            ).downloadBuffer({})
            const { buffer, width, height } = await renderPreview(original)
            const { public_id } = await uploadPreview(
              buffer,
              `galleries/${gid}/${photo.id}`
            )
            result = { previewPublicId: public_id, width, height }
          } catch (error) {
            console.error(`Preview failed for ${gid}/${photo.id}:`, error)
            if (retryCount < MAX_ATTEMPTS - 1) {
              firstError ??= error
              continue
            }
            result = 'failed'
          }
          await record(photo.id, result)
        }
      })
    } catch (error) {
      if (retryCount < MAX_ATTEMPTS - 1) throw error
      console.error(`Mega failed for ${gid}:`, error)
      for (const photo of pending) await record(photo.id, 'failed')
    }
    if (complete) await notifyComplete(gid, wasReady)
    if (firstError) throw firstError
  }
)

export const resetForRetry = (gid: string) => {
  const db = getFirestore()
  const galleryRef = db.doc(`galleries/${gid}`)
  return db.runTransaction(async (tx) => {
    const unfinished = await tx.get(
      galleryRef
        .collection('photos')
        .where('status', 'in', ['failed', 'pending'])
    )
    if (unfinished.empty) return []
    const gallery = await tx.get(galleryRef)
    unfinished.docs
      .filter((photo) => photo.get('status') === 'failed')
      .forEach((photo) => tx.update(photo.ref, { status: 'pending' }))
    // a ready gallery stays usable for the client while the retry runs
    tx.update(galleryRef, {
      failed: 0,
      ...(gallery.get('status') !== 'ready' && { status: 'processing' })
    })
    return unfinished.docs.map((photo) => photo.id)
  })
}

export const hasPhotos = async (gid: string) =>
  !(await getFirestore().collection(`galleries/${gid}/photos`).limit(1).get())
    .empty

export const retryPreviews = onCall<{ gid: string }>(
  {
    region: REGION,
    memory: '1GiB',
    timeoutSeconds: 540,
    secrets: [MEGA_SESSION, SMTP_CONNECTION_URI]
  },
  async ({ auth, data }) => {
    if (auth?.token.role !== 'admin')
      throw new HttpsError('permission-denied', 'Admin only')
    const gallery = await getFirestore().doc(`galleries/${data.gid}`).get()
    const photographerId = auth.token.photographerId
    if (!photographerId || gallery.get('photographerId') !== photographerId) {
      throw new HttpsError('permission-denied', 'Not your gallery')
    }
    if (await hasPhotos(data.gid)) {
      await enqueuePreviews(data.gid, await resetForRetry(data.gid))
      return
    }
    await gallery.ref.update({ status: 'processing' })
    await listAndEnqueue(gallery)
  }
)
