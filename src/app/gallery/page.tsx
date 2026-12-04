import { redirect } from 'next/navigation'

import SelectionGrid from '@/components/gallery/selection-grid'
import { adminDb } from '@/lib/firebase-admin'
import { getT } from '@/lib/locale'
import { requireUser } from '@/lib/session'
import type { Photo } from '@/types/gallery'

const previewUrl = (publicId: string, width: number) =>
  `https://res.cloudinary.com/${process.env.CLOUDINARY_CLOUD_NAME}/image/upload/w_${width},q_auto,f_auto/${publicId}`

const GalleryPage = async () => {
  let uid: string
  try {
    ;({ uid } = await requireUser())
  } catch {
    redirect('/auth')
  }
  const db = adminDb()
  const t = await getT()
  const [gallery, order] = await Promise.all([
    db.doc(`galleries/${uid}`).get(),
    db.doc(`orders/${uid}`).get()
  ])

  const message = (text: string) => <p className="text-lg">{text}</p>
  const body = async () => {
    const status = gallery.data()?.status
    if (!gallery.exists) return message(t.gallery.notReady)
    if (order.exists) {
      const { status: orderStatus, deliveryLink } = order.data() ?? {}
      if (orderStatus === 'delivered' && deliveryLink)
        return (
          <div className="grid gap-4">
            {message(t.gallery.delivered)}
            <a
              href={deliveryLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit rounded-full bg-accent px-7 py-3 text-[15px] font-medium text-white transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-100"
            >
              {t.gallery.download}
            </a>
            <p className="text-[15px]">{t.gallery.zipNote}</p>
          </div>
        )
      return message(
        orderStatus === 'selected' ? t.gallery.selected : t.gallery.paid
      )
    }
    if (status === 'processing') return message(t.gallery.processing)
    if (status === 'failed') return message(t.gallery.failed)

    const photos = await gallery.ref
      .collection('photos')
      .where('status', '==', 'done')
      .get()
    if (photos.empty) return message(t.gallery.noPhotos)
    return (
      <SelectionGrid
        galleryId={gallery.id}
        photos={photos.docs
          .map((d) => ({ ...(d.data() as Required<Photo>), id: d.id }))
          .sort(
            (a, b) =>
              a.path.localeCompare(b.path, undefined, { numeric: true }) ||
              a.fileName.localeCompare(b.fileName, undefined, { numeric: true })
          )
          .map(({ id, fileName, previewPublicId, width, height }) => ({
            id,
            fileName,
            width,
            height,
            url: previewUrl(previewPublicId, 600),
            largeUrl: previewUrl(previewPublicId, 1600)
          }))}
      />
    )
  }

  return (
    <main className="min-h-screen px-4 py-16 text-primary md:px-10 xl:px-[10%]">
      <h1 className="mb-8 text-h font-normal">{t.gallery.title}</h1>
      {await body()}
    </main>
  )
}

export default GalleryPage
