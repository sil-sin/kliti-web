'use client'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type PanInfo
} from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import Image from 'next/image'
import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode
} from 'react'

import { useI18n } from '@/components/locale-provider'

export type LightboxPhoto = {
  id: string
  src: string
  alt: string
  width: number
  height: number
}

type Props = {
  photos: LightboxPhoto[]
  index: number | null
  onIndexChange: (index: number | null) => void
  // Thumbnails carry data-lightbox={`${group}-${photo.id}`} so the photo can grow from and shrink back to them
  group: string
  unoptimized?: boolean
  action?: (photo: LightboxPhoto) => ReactNode
}

const EASE = [0.2, 0.7, 0.2, 1] as const
const SWIPE = 80
const iconButton =
  'flex size-11 items-center justify-center rounded-full text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-100'

// Same box as `box()` below, in pixels, for the grow/shrink transform
const fitWidth = ({ width, height }: LightboxPhoto) =>
  Math.min(
    window.innerWidth - 32,
    ((window.innerHeight - 160) * width) / height,
    width
  )

const box = ({ width, height }: LightboxPhoto) => ({
  width: `min(calc(100vw - 32px), calc((100svh - 160px) * ${width / height}), ${width}px)`,
  aspectRatio: `${width} / ${height}`
})

// Transform that puts the centred photo exactly over its thumbnail; a plain fade when the thumbnail is off screen
const toThumbnail = (group: string, photo: LightboxPhoto) => {
  const rect = document
    .querySelector(`[data-lightbox="${group}-${photo.id}"]`)
    ?.getBoundingClientRect()
  if (!rect || rect.bottom < 0 || rect.top > window.innerHeight)
    return { opacity: 0, scale: 0.95 }
  return {
    x: rect.left + rect.width / 2 - window.innerWidth / 2,
    y: rect.top + rect.height / 2 - window.innerHeight / 2,
    scale: rect.width / fitWidth(photo),
    opacity: 1
  }
}

const slide = {
  enter: (direction: number) => ({ x: direction * 120, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({ x: direction * -120, opacity: 0 })
}

const Lightbox = ({
  photos,
  index,
  onIndexChange,
  group,
  unoptimized,
  action
}: Props) => {
  const { t } = useI18n()
  const still = useReducedMotion()
  const dialog = useRef<HTMLDivElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const returnTo = useRef<HTMLElement | null>(null)
  const [direction, setDirection] = useState(0)
  const [last, setLast] = useState(index)
  if (index !== null && index !== last) setLast(index)
  const open = index !== null
  const current = last ?? 0
  const photo = photos[current]

  useEffect(() => {
    if (!open) return
    const opener = document.activeElement as HTMLElement | null
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    closeButton.current?.focus()
    return () => {
      document.body.style.overflow = overflow
      ;(returnTo.current ?? opener)?.focus()
      returnTo.current = null
    }
  }, [open])

  const go = (step: number) => {
    const next = current + step
    if (next < 0 || next >= photos.length) return
    setDirection(step)
    onIndexChange(next)
  }

  const close = () => {
    returnTo.current = document.querySelector(
      `[data-lightbox="${group}-${photo.id}"]`
    )
    setDirection(0)
    onIndexChange(null)
  }

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') close()
    else if (event.key === 'ArrowLeft') go(-1)
    else if (event.key === 'ArrowRight') go(1)
    else if (event.key === 'Tab') {
      const focusable = dialog.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href]'
      )
      if (!focusable?.length) return
      const first = focusable[0]
      const end = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) end.focus()
      else if (!event.shiftKey && document.activeElement === end) first.focus()
      else return
    } else return
    event.preventDefault()
  }

  const onDragEnd = (_: unknown, { offset, velocity }: PanInfo) => {
    if (offset.x < -SWIPE || velocity.x < -500) go(1)
    else if (offset.x > SWIPE || velocity.x > 500) go(-1)
  }

  const image = (item: LightboxPhoto, preload = false) => (
    <Image
      src={item.src}
      alt={item.alt}
      fill
      sizes="100vw"
      unoptimized={unoptimized}
      draggable={false}
      loading={preload ? 'eager' : undefined}
      className="select-none object-contain"
    />
  )

  return (
    <AnimatePresence>
      {open && photo && (
        <motion.div
          key="lightbox"
          ref={dialog}
          role="dialog"
          aria-modal
          tabIndex={-1}
          aria-label={t.lightbox.dialog}
          onKeyDown={onKeyDown}
          className="fixed inset-0 z-50 text-white outline-none backdrop-blur-sm"
          initial={{ backgroundColor: 'rgba(0,0,0,0)' }}
          animate={{ backgroundColor: 'rgba(0,0,0,0.9)' }}
          exit={{ backgroundColor: 'rgba(0,0,0,0)' }}
          transition={{ duration: still ? 0 : 0.3 }}
        >
          <motion.div
            className="absolute inset-0"
            initial={still ? false : toThumbnail(group, photo)}
            animate={{ x: 0, y: 0, scale: 1, opacity: 1 }}
            exit={
              still
                ? { opacity: 0, transition: { duration: 0 } }
                : toThumbnail(group, photo)
            }
            transition={{ duration: 0.35, ease: EASE }}
          >
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={photo.id}
                custom={direction}
                variants={slide}
                initial={still ? false : 'enter'}
                animate="center"
                exit={still ? undefined : 'exit'}
                transition={{ duration: 0.3, ease: EASE }}
                drag={photos.length > 1 ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.6}
                onDragEnd={onDragEnd}
                className="absolute inset-0 flex touch-pan-y items-center justify-center"
              >
                <div className="relative" style={box(photo)}>
                  {image(photo)}
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 py-3">
            <p aria-live="polite" className="text-[15px]">
              {t.lightbox.counter
                .replace('{i}', String(current + 1))
                .replace('{n}', String(photos.length))}
            </p>
            <button
              ref={closeButton}
              type="button"
              aria-label={t.lightbox.close}
              onClick={close}
              className={iconButton}
            >
              <X aria-hidden className="size-6" />
            </button>
          </div>

          {current > 0 && (
            <button
              type="button"
              aria-label={t.lightbox.previous}
              onClick={() => go(-1)}
              className={`${iconButton} absolute left-2 top-1/2 -translate-y-1/2 bg-black/30 md:left-6`}
            >
              <ChevronLeft aria-hidden className="size-7" />
            </button>
          )}
          {current < photos.length - 1 && (
            <button
              type="button"
              aria-label={t.lightbox.next}
              onClick={() => go(1)}
              className={`${iconButton} absolute right-2 top-1/2 -translate-y-1/2 bg-black/30 md:right-6`}
            >
              <ChevronRight aria-hidden className="size-7" />
            </button>
          )}

          {action && (
            <div className="absolute inset-x-0 bottom-0 flex justify-center px-4 py-5">
              {action(photo)}
            </div>
          )}

          <div hidden>
            {[photos[current - 1], photos[current + 1]].map(
              (neighbour) =>
                neighbour && (
                  <div key={neighbour.id} className="relative">
                    {image(neighbour, true)}
                  </div>
                )
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default Lightbox
