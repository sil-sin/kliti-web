'use client'
import classNames from 'classnames'
import NextLink from 'next/link'

import { useShutter } from '@/components/ui/shutter'

type Tab = { href: string; name: string; current: boolean }

const CategoryTabs = ({ tabs, label }: { tabs: Tab[]; label: string }) => {
  const { navigate } = useShutter()

  return (
    <nav aria-label={label} className="mb-16 flex flex-wrap gap-2">
      {tabs.map(({ href, name, current }) => (
        <NextLink
          key={href}
          href={href}
          scroll={false}
          aria-current={current ? 'page' : undefined}
          onClick={(event) => {
            if (
              event.metaKey ||
              event.ctrlKey ||
              event.shiftKey ||
              event.altKey ||
              current
            )
              return
            event.preventDefault()
            navigate(href)
          }}
          className={classNames(
            'rounded-full px-5 py-2 text-[15px] transition-colors',
            current
              ? 'bg-primary text-white'
              : 'bg-secondary text-primary hover:bg-secondary-dark'
          )}
        >
          {name}
        </NextLink>
      ))}
    </nav>
  )
}

export default CategoryTabs
