'use client'
import Image from 'next/image'
import { useState } from 'react'

import Lightbox from '@/components/lightbox/lightbox'
import { useI18n } from '@/components/locale-provider'
import type { Photo } from '@/lib/site'

// Portfolio photos carry a blur placeholder; gallery previews from Cloudinary don't
type GridPhoto = Omit<Photo, 'blur'> & { blur?: string; large?: string }

const PhotoGrid = ({
  slug,
  photos,
  unoptimized
}: {
  slug: string
  photos: GridPhoto[]
  unoptimized?: boolean
}) => {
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
              placeholder={blur ? 'blur' : 'empty'}
              blurDataURL={blur}
              unoptimized={unoptimized}
              width={width}
              height={height}
              sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
              className="h-auto w-full transition-transform duration-300 [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.03]"
            />
          </button>
        ))}
      </div>
      <Lightbox
        photos={items.map((item) => ({ ...item, src: item.large ?? item.src }))}
        index={index}
        onIndexChange={setIndex}
        group={slug}
        unoptimized={unoptimized}
      />
    </>
  )
}

export default PhotoGrid
