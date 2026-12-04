'use client'
import { Check } from 'lucide-react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { Fragment, useState, useTransition } from 'react'

import { submitOrder } from '@/app/actions/orders'
import Lightbox from '@/components/lightbox/lightbox'
import { useI18n } from '@/components/locale-provider'
import type { Format } from '@/types/gallery'

export type GalleryPhoto = {
  id: string
  fileName: string
  width: number
  height: number
  url: string
  largeUrl: string
}

const formats: Format[] = ['digital', 'print', 'cd']

const SelectionGrid = ({
  galleryId,
  photos
}: {
  galleryId: string
  photos: GalleryPhoto[]
}) => {
  const { t } = useI18n()
  const router = useRouter()
  const [selected, setSelected] = useState<string[]>([])
  const [index, setIndex] = useState<number | null>(null)
  const [format, setFormat] = useState<Format>('digital')
  const [error, setError] = useState('')
  const [pending, startTransition] = useTransition()

  const toggle = (id: string) =>
    setSelected((current) =>
      current.includes(id) ? current.filter((x) => x !== id) : [...current, id]
    )

  const submit = () =>
    startTransition(async () => {
      setError('')
      try {
        const result = await submitOrder(galleryId, selected, format)
        if (!('error' in result)) return router.refresh()
        if (result.error === 'already_ordered') return router.refresh()
        setError(t.gallery.errors[result.error])
      } catch {
        setError(t.gallery.errors.generic)
      }
    })

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 pb-40 md:grid-cols-3 lg:grid-cols-4">
        {photos.map((photo, i) => {
          const on = selected.includes(photo.id)
          return (
            <li key={photo.id} className="relative">
              <button
                type="button"
                data-lightbox={`gallery-${photo.id}`}
                aria-label={t.gallery.open.replace('{name}', photo.fileName)}
                onClick={() => setIndex(i)}
                className={`block w-full cursor-zoom-in overflow-hidden rounded border-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-100 ${
                  on ? 'border-accent' : 'border-transparent'
                }`}
              >
                <Image
                  src={photo.url}
                  alt=""
                  width={photo.width}
                  height={photo.height}
                  unoptimized
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                  className="h-auto w-full"
                />
              </button>
              <button
                type="button"
                aria-pressed={on}
                aria-label={t.gallery.toggle.replace('{name}', photo.fileName)}
                onClick={() => toggle(photo.id)}
                className={`absolute top-3 right-3 flex size-9 items-center justify-center rounded-full border-2 shadow-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-100 ${
                  on
                    ? 'border-secondary-warm bg-accent text-white'
                    : 'border-white bg-black/30 text-transparent hover:bg-black/50'
                }`}
              >
                <Check aria-hidden className="size-5" strokeWidth={3} />
              </button>
            </li>
          )
        })}
      </ul>

      <Lightbox
        photos={photos.map(({ id, largeUrl, fileName, width, height }) => ({
          id,
          src: largeUrl,
          alt: fileName,
          width,
          height
        }))}
        index={index}
        onIndexChange={setIndex}
        group="gallery"
        unoptimized
        action={({ id }) => {
          const on = selected.includes(id)
          return (
            <button
              type="button"
              aria-pressed={on}
              onClick={() => toggle(id)}
              className={`flex items-center gap-2 rounded-full px-7 py-2.5 text-[15px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                on
                  ? 'bg-gold-100 text-primary hover:bg-gold-300'
                  : 'bg-white/15 text-white hover:bg-white/25'
              }`}
            >
              <Check aria-hidden className="size-5" strokeWidth={3} />
              {on ? t.gallery.selectedOne : t.gallery.select}
            </button>
          )
        }}
      />

      <div className="fixed inset-x-0 bottom-0 flex flex-wrap items-center gap-x-8 gap-y-3 bg-primary px-4 py-4 text-white md:px-10 xl:px-[10%]">
        <p aria-live="polite" className="text-[15px] font-medium">
          {t.gallery.selectedCount.split('{n}').map((part, i) => (
            <Fragment key={i}>
              {i > 0 && (
                <span className="text-gold-300">{selected.length}</span>
              )}
              {part}
            </Fragment>
          ))}
        </p>
        <fieldset className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <legend className="sr-only">{t.gallery.format}</legend>
          {formats.map((value) => (
            <label key={value} className="flex items-center gap-2 text-[15px]">
              <input
                type="radio"
                name="format"
                value={value}
                checked={format === value}
                onChange={() => setFormat(value)}
                className="accent-gold-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-100"
              />
              {t.gallery[value]}
            </label>
          ))}
        </fieldset>
        <button
          type="button"
          onClick={submit}
          disabled={selected.length === 0 || pending}
          className="rounded-full bg-gold-100 px-7 py-2 text-[15px] font-medium text-primary transition-colors hover:bg-gold-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:opacity-60"
        >
          {pending ? t.gallery.submitting : t.gallery.submit}
        </button>
        <p aria-live="polite" className="text-[15px]">
          {error}
        </p>
      </div>
    </>
  )
}

export default SelectionGrid
