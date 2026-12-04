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
      <div className="columns-2 gap-4 md:columns-3 lg:columns-4">
        {items.map(({ id, src, alt, width, height, blur }, i) => (
          <button
            key={id}
            type="button"
            data-reveal
            data-lightbox={`${slug}-${id}`}
            aria-label={t.lightbox.open.replace('{alt}', alt)}
            onClick={() => setIndex(i)}
            className="group mb-4 block w-full cursor-zoom-in break-inside-avoid overflow-hidden bg-secondary"
          >
            <Image
              src={src}
              alt=""
              placeholder="blur"
              blurDataURL={blur}
              width={width}
              height={height}
              sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
              className="h-auto w-full transition-transform duration-300 [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.03]"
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
