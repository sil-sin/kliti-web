import classNames from 'classnames'
import type { Timestamp } from 'firebase-admin/firestore'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import type { ReactNode } from 'react'

import SelectionGrid from '@/components/gallery/selection-grid'
import VerifyEmail from '@/components/gallery/verify-email'
import PhotoGrid from '@/components/portfolio-grid/photo-grid'
import { adminAuth, adminDb } from '@/lib/firebase-admin'
import { dateLocales } from '@/lib/i18n'
import { getLocale, getT } from '@/lib/locale'
import { PREVIEW_DAYS, purchasedIds } from '@/lib/orders'
import { requireUser, type Session } from '@/lib/session'
import type { Order, Photo } from '@/types/gallery'

const previewUrl = (publicId: string, width: number) =>
  `https://res.cloudinary.com/${process.env.CLOUDINARY_CLOUD_NAME}/image/upload/w_${width},q_auto,f_auto/${publicId}`

const tabClass = (current: boolean) =>
  classNames(
    'border-b pb-1.5 text-[14px] uppercase tracking-[0.16em] transition-colors',
    current
      ? 'border-primary text-primary'
      : 'border-transparent text-neutral-500 hover:text-primary'
  )

const GalleryPage = async ({
  searchParams
}: {
  searchParams: Promise<{ tab?: string }>
}) => {
  let session: Session
  try {
    session = await requireUser()
  } catch {
    redirect('/auth')
  }
  const db = adminDb()
  // the session cookie keeps email_verified from sign-in, so ask Auth for the current value
  const [t, locale, gallery, orderDoc, account, user, { tab: requested }] =
    await Promise.all([
      getT(),
      getLocale(),
      db.doc(`galleries/${session.uid}`).get(),
      db.doc(`orders/${session.uid}`).get(),
      adminAuth().getUser(session.uid),
      // settings save the name here, not on the Auth account
      db.doc(`users/${session.uid}`).get(),
      searchParams
    ])
  const text = t.gallery
  const data = gallery.data()
  const order = orderDoc.data() as Order | undefined

  const message = (body: string) => <p className="text-lg">{body}</p>
  const card = (body: ReactNode) => (
    <section className="max-w-2xl bg-secondary-warm p-8 md:p-10">
      <h2 className="text-3xl">{text.emptyTitle}</h2>
      {body}
    </section>
  )

  const content = async () => {
    if (!data || data.status === 'processing')
      return card(
        <>
          <ol className="mt-6 grid list-decimal gap-2 pl-5">
            {text.emptySteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <p className="mt-6 text-neutral-600">
            {data ? text.processing : text.emptyNote}
          </p>
        </>
      )
    if (data.status === 'failed') return card(message(text.failed))

    const bought = purchasedIds(order)
    const expired = !!data.previewsDeletedAt
    const photos = expired
      ? []
      : (
          await gallery.ref
            .collection('photos')
            .where('status', '==', 'done')
            .get()
        ).docs
          .map((d) => ({ ...(d.data() as Required<Photo>), id: d.id }))
          .sort(
            (a, b) =>
              a.path.localeCompare(b.path, undefined, { numeric: true }) ||
              a.fileName.localeCompare(b.fileName, undefined, {
                numeric: true
              })
          )
    const tab =
      bought.length && requested !== 'previews' ? 'photos' : 'previews'
    const inProgress = order && order.status !== 'delivered'
    const until = (data.deliveredAt as Timestamp | undefined)?.toDate()
    until?.setDate(until.getDate() + PREVIEW_DAYS)

    const previews = () => {
      if (inProgress) return null
      if (expired) return message(text.expired)
      const remaining = photos.filter(({ id }) => !bought.includes(id))
      if (!remaining.length)
        return message(bought.length ? text.allBought : text.noPhotos)
      return (
        <>
          {bought.length > 0 && until && (
            <div className="mb-10 max-w-2xl">
              <h2 className="text-3xl">{text.moreTitle}</h2>
              <p className="mt-2">
                {text.moreText.replace(
                  '{date}',
                  until.toLocaleDateString(dateLocales[locale], {
                    dateStyle: 'long'
                  })
                )}
              </p>
            </div>
          )}
          <SelectionGrid
            galleryId={gallery.id}
            photos={remaining.map(
              ({ id, fileName, previewPublicId, width, height }) => ({
                id,
                fileName,
                width,
                height,
                url: previewUrl(previewPublicId, 600),
                largeUrl: previewUrl(previewPublicId, 1600)
              })
            )}
          />
        </>
      )
    }

    const yours = () => (
      <>
        {order?.deliveryLink && (
          <div className="mb-10 grid gap-4">
            <a
              href={order.deliveryLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit rounded-full bg-accent px-7 py-3 text-[15px] font-medium text-white transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-100"
            >
              {text.download}
            </a>
            <p className="text-[15px]">{text.zipNote}</p>
          </div>
        )}
        {!expired && (
          <PhotoGrid
            slug="bought"
            unoptimized
            photos={photos
              .filter(({ id }) => bought.includes(id))
              .map(({ fileName, previewPublicId, width, height }) => ({
                src: previewUrl(previewPublicId, 600),
                large: previewUrl(previewPublicId, 1600),
                alt: fileName,
                width,
                height
              }))}
          />
        )}
      </>
    )

    return (
      <>
        {inProgress &&
          message(order.status === 'selected' ? text.selected : text.paid)}
        {bought.length > 0 && (
          <nav
            aria-label={text.tabs}
            className="my-10 flex flex-wrap gap-x-9 gap-y-3"
          >
            {(['photos', 'previews'] as const).map((key) => (
              <Link
                key={key}
                href={`/gallery?tab=${key}`}
                scroll={false}
                aria-current={tab === key ? 'page' : undefined}
                className={tabClass(tab === key)}
              >
                {key === 'photos' ? text.tabPhotos : text.tabPreviews}
              </Link>
            ))}
          </nav>
        )}
        {tab === 'photos' ? yours() : previews()}
      </>
    )
  }

  return (
    <main className="min-h-screen bg-secondary-warm px-4 py-16 text-primary md:px-10 xl:px-[10%]">
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
        <h1 className="text-h font-normal">{text.title}</h1>
        <p className="text-neutral-600">
          {text.welcome.replace(
            '{name}',
            user.get('displayName') || account.displayName || session.email
          )}
        </p>
      </div>
      {!account.emailVerified && <VerifyEmail email={session.email} />}
      {await content()}
    </main>
  )
}

export default GalleryPage
