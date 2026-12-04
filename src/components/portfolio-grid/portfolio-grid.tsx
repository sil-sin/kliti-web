import PhotoGrid from '@/components/portfolio-grid/photo-grid'
import { getT } from '@/lib/locale'
import type { PortfolioGroup } from '@/lib/site'

const PortfolioGrid = async ({ groups }: { groups: PortfolioGroup[] }) => {
  const { albums } = await getT()

  return (
    <div className="space-y-32">
      {groups.map(({ slug, photos }) => (
        <section
          key={slug}
          aria-labelledby={`group-${slug}`}
          className="relative"
        >
          <span
            aria-hidden
            className="ghost-word -top-10 right-0 text-accent/[0.06]"
          >
            {albums.groups[slug].name}
          </span>
          <div className="mb-10 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-accent-light pb-5">
            <h2
              id={`group-${slug}`}
              className="font-serif text-[clamp(2.75rem,6vw,5rem)] font-light leading-none"
            >
              {albums.groups[slug].name}
            </h2>
            <p className="text-[15px] text-accent-dark">
              {photos.length
                ? albums.count.replace('{n}', String(photos.length))
                : albums.soon}
            </p>
            <ul className="flex w-full flex-wrap gap-x-8 gap-y-1 text-[15px] text-neutral-600">
              {albums.groups[slug].points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
          {photos.length > 0 && <PhotoGrid slug={slug} photos={photos} />}
        </section>
      ))}
    </div>
  )
}

export default PortfolioGrid
