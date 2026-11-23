import Image from 'next/image'
import NextLink from 'next/link'
import { portfolio } from '@/lib/site'
import { getT } from '@/lib/locale'

const AlbumStrip = async () => {
  const { services, albums } = await getT()
  const verses = portfolio.flatMap(({ slug, photos }) =>
    photos.map((photo, i) => ({ slug, photo, opensGroup: i === 0 }))
  )

  return (
    <section
      id="albums"
      aria-labelledby="albums-heading"
      className="scroll-mt-6 px-4 pb-32 pt-40 md:px-10 xl:px-[10%]"
    >
      <h2
        id="albums-heading"
        className="max-w-[20ch] text-balance text-h font-normal"
      >
        {services.heading}
      </h2>
      <ul className="mx-auto mt-20 flex max-w-[1100px] flex-col gap-16 md:mt-28 md:gap-0">
        {verses.map(({ slug, photo, opensGroup }) => (
          <li
            key={photo.src}
            className="flex flex-col items-center gap-6 md:flex-row md:gap-14 md:pl-[6%] md:even:flex-row-reverse md:even:pl-0 md:even:pr-[6%] md:[&+li]:-mt-24"
          >
            <NextLink
              href={`/portfolio?category=${slug}`}
              className="group block w-full overflow-hidden md:w-[420px] md:flex-none"
              style={{ maxWidth: photo.width }}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(min-width: 768px) 420px, 92vw"
                className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </NextLink>
            {opensGroup && (
              <h3 className="-order-1 text-5xl text-primary md:order-none">
                {albums.groups[slug].name}
              </h3>
            )}
          </li>
        ))}
      </ul>
      <p className="mx-auto mt-28 max-w-[1100px] md:pl-[6%]">
        <NextLink
          href="/portfolio"
          className="text-accent-dark underline underline-offset-[6px] hover:text-primary"
        >
          {albums.seeAll}
        </NextLink>
      </p>
    </section>
  )
}

export default AlbumStrip
