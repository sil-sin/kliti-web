import NextLink from 'next/link'
import classNames from 'classnames'
import PortfolioGrid from '@/components/portfolio-grid/portfolio-grid'
import PageIntro from '@/components/page-intro/page-intro'
import { introPhotos, portfolio } from '@/lib/site'
import { getT } from '@/lib/locale'

export default async function PortfolioPage({
  searchParams
}: {
  searchParams: Promise<{ category?: string }>
}) {
  const { category } = await searchParams
  const t = await getT()
  const selected = portfolio.filter(
    (group) => !category || group.slug === category
  )
  const tabs = [
    { slug: undefined, name: t.portfolio.all },
    ...portfolio.map(({ slug }) => ({ slug, name: t.albums.groups[slug].name }))
  ]

  return (
    <main>
      <PageIntro
        title={t.portfolio.title}
        text={t.portfolio.text}
        action={{ href: '/contact#book', label: t.portfolio.action }}
        photo={introPhotos.portfolio}
      />
      <div className="px-4 pb-24 pt-16">
        <nav
          aria-label={t.portfolio.filter}
          className="mb-16 flex flex-wrap gap-2"
        >
          {tabs.map(({ slug, name }) => (
            <NextLink
              key={name}
              href={slug ? `/portfolio?category=${slug}` : '/portfolio'}
              aria-current={category === slug ? 'page' : undefined}
              className={classNames(
                'rounded-full px-5 py-2 text-[15px] transition-colors',
                category === slug
                  ? 'bg-primary text-white'
                  : 'bg-secondary text-primary hover:bg-secondary-dark'
              )}
            >
              {name}
            </NextLink>
          ))}
        </nav>
        {selected.length ? (
          <PortfolioGrid groups={selected} />
        ) : (
          <p className="text-neutral-600">{t.portfolio.empty}</p>
        )}
      </div>
    </main>
  )
}
