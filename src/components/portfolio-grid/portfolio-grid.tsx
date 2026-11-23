import Image from 'next/image'
import type { PortfolioGroup } from '@/lib/site'
import { getT } from '@/lib/locale'

const PortfolioGrid = async ({ groups }: { groups: PortfolioGroup[] }) => {
  const { albums } = await getT()

  return (
    <div className="space-y-24">
      {groups.map(({ slug, photos }) => (
        <section key={slug} aria-labelledby={`group-${slug}`}>
          {photos.length ? (
          <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {photos.map(({ src, alt }) => (
              <div
                key={src}
                data-reveal
                className="group relative aspect-[4/5] overflow-hidden bg-secondary"
              >
                <Image
                  src={src}
                  alt={alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
            ))}
          </div>
          ) : (
            <p className="bg-secondary px-6 py-16 text-center text-lg">
              {albums.soon}
            </p>
          )}
          <h2 id={`group-${slug}`} className="mt-8 text-h font-light">
            {albums.groups[slug].name}
          </h2>
          <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-1">
            {albums.groups[slug].points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

export default PortfolioGrid
