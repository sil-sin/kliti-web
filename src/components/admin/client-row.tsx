'use client'
import { httpsCallable } from 'firebase/functions'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

import {
  deliverOrder,
  markPaid,
  resetOrder,
  retryDelivery
} from '@/app/actions/orders'
import LinkFolderModal from '@/components/admin/link-folder-modal'
import { useI18n } from '@/components/locale-provider'
import { functions } from '@/lib/firebase'
import { dateLocales, type Dictionary } from '@/lib/i18n'
import type { Gallery, Order } from '@/types/gallery'
import type { UserRecord } from '@/types/user'

const retryPreviews = httpsCallable<{ gid: string }, unknown>(
  functions,
  'retryPreviews'
)

const galleryLabel = (t: Dictionary['admin'], gallery: Gallery | null) => {
  if (!gallery) return t.noGallery
  if (gallery.status === 'processing')
    return t.processing
      .replace('{done}', String(gallery.done))
      .replace('{total}', String(gallery.total))
  return gallery.status === 'ready' ? t.ready : t.failed
}

const orderLabel = (t: Dictionary['admin'], order: Order | null) => {
  if (!order) return t.noOrder
  return {
    selected: t.orderSelected,
    paid: t.orderPaid,
    moved: t.orderMoved,
    delivered: t.orderDelivered,
    failed: t.orderFailed
  }[order.status]
}

const actionClass =
  'whitespace-nowrap rounded-full border border-primary px-4 py-2 text-[15px] transition-colors hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-100 disabled:opacity-60'

const ClientRow = ({
  user,
  gallery,
  order
}: {
  user: UserRecord
  gallery: Gallery | null
  order: Order | null
}) => {
  const { locale, t } = useI18n()
  const router = useRouter()
  const [retry, setRetry] = useState<'idle' | 'pending' | 'error'>('idle')
  const [orderAction, setOrderAction] = useState<
    'idle' | 'pending' | 'error' | 'copied'
  >('idle')
  const [deliveryLink, setDeliveryLink] = useState('')

  const handleRetry = async () => {
    if (!gallery) return
    setRetry('pending')
    try {
      await retryPreviews({ gid: gallery.id })
      setRetry('idle')
      router.refresh()
    } catch {
      setRetry('error')
    }
  }

  const runOrderAction = async (action: () => Promise<unknown>) => {
    setOrderAction('pending')
    try {
      await action()
      setOrderAction('idle')
      router.refresh()
    } catch {
      setOrderAction('error')
    }
  }

  const orderButtons: [string, string, () => Promise<unknown>][] = []
  if (order?.status === 'selected')
    orderButtons.push(
      [t.admin.markPaid, t.admin.markPaidFor, () => markPaid(order.id)],
      [t.admin.resetOrder, t.admin.resetOrderFor, () => resetOrder(order.id)]
    )
  if (order?.status === 'failed')
    orderButtons.push([
      t.admin.retryDelivery,
      t.admin.retryDeliveryFor,
      () => retryDelivery(order.id)
    ])

  // explains a row that has no button yet
  const note =
    gallery?.status === 'processing'
      ? t.admin.notePreparing
      : gallery?.status === 'ready' && !order
        ? t.admin.noteWaiting
        : order?.status === 'paid'
          ? t.admin.noteDelivering
          : null

  return (
    <tr className="border-b border-black/10">
      <td className="px-4 py-3">{user.name}</td>
      <td className="px-4 py-3">{user.email}</td>
      <td className="px-4 py-3">{user.phone || '-'}</td>
      <td className="px-4 py-3">
        {new Date(user.createdAt).toLocaleDateString(dateLocales[locale])}
      </td>
      <td className="px-4 py-3">{galleryLabel(t.admin, gallery)}</td>
      <td className="px-4 py-3">{orderLabel(t.admin, order)}</td>
      <td className="px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          {!gallery && (
            <LinkFolderModal
              clientUid={user.uid}
              clientName={user.name}
              onLinked={router.refresh}
            />
          )}
          {gallery && (gallery.status === 'failed' || gallery.failed > 0) && (
            <button
              type="button"
              onClick={handleRetry}
              disabled={retry === 'pending'}
              aria-label={t.admin.retryPreviewsFor.replace('{name}', user.name)}
              className={actionClass}
            >
              {retry === 'pending' ? t.admin.retrying : t.admin.retryPreviews}
            </button>
          )}
          {orderButtons.map(([label, ariaLabel, action]) => (
            <button
              key={label}
              type="button"
              onClick={() => runOrderAction(action)}
              disabled={orderAction === 'pending'}
              aria-label={ariaLabel.replace('{name}', user.name)}
              className={actionClass}
            >
              {orderAction === 'pending' ? t.admin.working : label}
            </button>
          ))}
          {order?.status === 'moved' && (
            <form
              className="flex flex-wrap items-center gap-2"
              onSubmit={(event) => {
                event.preventDefault()
                runOrderAction(() => deliverOrder(order.id, deliveryLink))
              }}
            >
              <input
                type="url"
                required
                pattern="https://mega\.nz/.+"
                value={deliveryLink}
                onChange={(event) => setDeliveryLink(event.target.value)}
                placeholder="https://mega.nz/folder/…"
                aria-label={t.admin.deliveryLinkFor.replace(
                  '{name}',
                  user.name
                )}
                className="w-64 rounded border border-primary px-3 py-2 text-[15px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-100"
              />
              <button
                type="submit"
                disabled={orderAction === 'pending'}
                className={actionClass}
              >
                {orderAction === 'pending' ? t.admin.working : t.admin.deliver}
              </button>
            </form>
          )}
          {order?.status === 'delivered' && order.deliveryLink && (
            <button
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(order.deliveryLink!)
                  setOrderAction('copied')
                  setTimeout(() => setOrderAction('idle'), 3000)
                } catch {
                  setOrderAction('error')
                }
              }}
              aria-label={t.admin.copyLinkFor.replace('{name}', user.name)}
              className={actionClass}
            >
              {t.admin.copyLink}
            </button>
          )}
          {note && <span className="text-[15px] text-neutral-500">{note}</span>}
          <span aria-live="polite" className="text-[15px] text-red-700">
            {retry === 'error' ? t.admin.retryError : ''}
            {orderAction === 'error' ? t.admin.actionError : ''}
          </span>
          <span aria-live="polite" className="text-[15px]">
            {orderAction === 'copied' ? t.admin.copied : ''}
          </span>
        </div>
      </td>
    </tr>
  )
}

export default ClientRow
