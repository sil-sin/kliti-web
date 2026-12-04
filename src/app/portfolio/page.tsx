import PageIntro from '@/components/page-intro/page-intro'
import CategoryTabs from '@/components/portfolio-grid/category-tabs'
import PortfolioGrid from '@/components/portfolio-grid/portfolio-grid'
import { getT } from '@/lib/locale'
import { introPhotos, portfolio } from '@/lib/site'

export default async function PortfolioPage({
  searchParams
}: {
  searchParams: Promise<{ category?: string }>
}) {
  const category = (await searchParams).category || undefined
  const t = await getT()
  const selected = portfolio.filter(
    (group) => !category || group.slug === category
  )
  const tabs = [
    { slug: undefined, name: t.portfolio.all },
    ...portfolio.map(({ slug }) => ({ slug, name: t.albums.groups[slug].name }))
  ].map(({ slug, name }) => ({
    href: slug ? `/portfolio?category=${slug}` : '/portfolio',
    name,
    current: category === slug
  }))

  return (
    <main>
      <PageIntro
        title={t.portfolio.title}
        text={t.portfolio.text}
        action={{ href: '/contact#book', label: t.portfolio.action }}
        photo={introPhotos.portfolio}
      />
      <div className="band band-cream px-4 pb-24 pt-16 md:px-10 xl:px-[10%]">
        <CategoryTabs tabs={tabs} label={t.portfolio.filter}>
          {selected.length ? (
            <PortfolioGrid groups={selected} />
          ) : (
            <p className="text-neutral-600">{t.portfolio.empty}</p>
          )}
        </CategoryTabs>
      </div>
    </main>
  )
}
