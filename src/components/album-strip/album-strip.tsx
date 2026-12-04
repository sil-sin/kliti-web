import Image from 'next/image'
import NextLink from 'next/link'

import { getT } from '@/lib/locale'
import { portfolio } from '@/lib/site'

const AlbumStrip = async () => {
  const { services, albums } = await getT()
  const photos = portfolio[0].photos.slice(0, 5)

  return (
    <section
      id="albums"
      aria-labelledby="albums-heading"
      className="band band-cream viewfinder scroll-mt-6 px-4 py-32 md:px-10 xl:px-[10%]"
    >
      <p
        aria-hidden
        className="absolute right-[calc(var(--band-inset)+5rem)] top-11 text-[11px] tracking-[0.2em] text-accent-dark"
      >
        <span className="mr-2 inline-block size-[7px] rounded-full bg-error align-[1px]" />
        REC · 4K
      </p>
      <div className="grid gap-6 border-b border-accent-light pb-10 lg:grid-cols-2 lg:items-end lg:gap-20">
        <h2
          id="albums-heading"
          data-reveal
          className="max-w-[18ch] text-balance text-h font-normal"
        >
          {services.heading}
        </h2>
        <p data-reveal className="max-w-[44ch] text-lg lg:pb-2">
          {services.text}
        </p>
      </div>

      <NextLink
        href="/portfolio?category=weddings"
        aria-label={albums.groups.weddings.name}
        className="group mt-16 grid grid-cols-2 gap-2.5 lg:grid-cols-4"
      >
        {photos.map((photo, i) => (
          <div
            key={photo.src}
            data-reveal
            className={
              i === 0
                ? 'relative col-span-2 aspect-[4/5] overflow-hidden bg-secondary lg:row-span-2'
                : 'relative aspect-[4/5] overflow-hidden bg-secondary'
            }
          >
            <Image
              src={photo.src}
              placeholder="blur"
              blurDataURL={photo.blur}
              alt={photo.alt}
              fill
              sizes={
                i === 0
                  ? '(min-width: 1024px) 50vw, 100vw'
                  : '(min-width: 1024px) 25vw, 50vw'
              }
              className="object-cover transition-transform duration-300 [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.02]"
            />
          </div>
        ))}
      </NextLink>

      <ul className="mt-20 grid gap-x-10 gap-y-10 border-t border-accent pt-8 sm:grid-cols-2 lg:grid-cols-4">
        {portfolio.map(({ slug }, i) => (
          <li key={slug} data-reveal>
            <NextLink
              href={`/portfolio?category=${slug}`}
              className="group block"
            >
              <span className="mb-1.5 block text-xs tracking-[0.2em] text-accent-dark">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="font-serif text-4xl text-primary underline-offset-[6px] group-hover:text-accent-dark group-hover:underline">
                {albums.groups[slug].name}
              </span>
              <span className="mt-2 block">
                {albums.groups[slug].points[0]}
              </span>
            </NextLink>
          </li>
        ))}
      </ul>

      <p className="mt-16">
        <NextLink
          href="/portfolio"
          className="inline-block rounded-full border border-primary px-7 py-3 text-[15px] text-primary transition-colors hover:bg-primary hover:text-secondary-warm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-100"
        >
          {albums.seeAll}
        </NextLink>
      </p>
    </section>
  )
}

export default AlbumStrip
