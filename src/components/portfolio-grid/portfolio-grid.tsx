import PhotoGrid from '@/components/portfolio-grid/photo-grid'
import { getT } from '@/lib/locale'
import type { PortfolioGroup } from '@/lib/site'

const PortfolioGrid = async ({ groups }: { groups: PortfolioGroup[] }) => {
  const { albums } = await getT()

  return (
    <div className="space-y-24">
      {groups.map(({ slug, photos }) => (
        <section key={slug} aria-labelledby={`group-${slug}`}>
          {photos.length ? (
            <PhotoGrid slug={slug} photos={photos} />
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
