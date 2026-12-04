'use client'
import Image from 'next/image'
import { useState } from 'react'

import Lightbox from '@/components/lightbox/lightbox'
import { useI18n } from '@/components/locale-provider'
import type { Photo } from '@/lib/site'

const PhotoGrid = ({ slug, photos }: { slug: string; photos: Photo[] }) => {
  const { t } = useI18n()
  const [index, setIndex] = useState<number | null>(null)
  const items = photos.map((photo) => ({ ...photo, id: photo.src }))

  return (
    <>
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {items.map(({ id, src, alt }, i) => (
          <button
            key={id}
            type="button"
            data-reveal
            data-lightbox={`${slug}-${id}`}
            aria-label={t.lightbox.open.replace('{alt}', alt)}
            onClick={() => setIndex(i)}
            className="group relative aspect-[4/5] cursor-zoom-in overflow-hidden bg-secondary"
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </button>
        ))}
      </div>
      <Lightbox
        photos={items}
        index={index}
        onIndexChange={setIndex}
        group={slug}
      />
    </>
  )
}

export default PhotoGrid
