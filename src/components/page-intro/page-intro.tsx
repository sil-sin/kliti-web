import Image from 'next/image'

import FilmBand from '@/components/ui/film-band'
import Link from '@/components/ui/link'
import type { Photo } from '@/lib/site'

type PageIntroProps = {
  title: string
  text: string
  action: { href: string; label: string; external?: boolean }
  photo: Photo
}

const PageIntro = ({ title, text, action, photo }: PageIntroProps) => (
  <section className="grid grid-cols-1 gap-3 px-4 pb-3 lg:grid-cols-2">
    <div className="relative h-[34svh] overflow-hidden bg-primary lg:order-2 lg:h-[72svh]">
      <Image
        src={photo.src}
        placeholder="blur"
        blurDataURL={photo.blur}
        alt={photo.alt}
        fill
        priority
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="object-cover"
      />
    </div>
    <div className="flex flex-col bg-secondary lg:order-1">
      <FilmBand className="h-10 py-3 lg:h-14 lg:py-4" />
      <div className="flex flex-1 flex-col justify-center px-6 py-12 md:px-12">
        <h1 className="max-w-[18ch] text-balance text-h font-light">{title}</h1>
        <p className="mt-6 max-w-[40ch]">{text}</p>
        <Link
          href={action.href}
          external={action.external}
          className="mt-8 self-start"
        >
          {action.label}
        </Link>
      </div>
    </div>
  </section>
)

export default PageIntro
