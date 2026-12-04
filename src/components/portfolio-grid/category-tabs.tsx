'use client'
import classNames from 'classnames'
import NextLink from 'next/link'

import { useShutter } from '@/components/ui/shutter'

type Tab = { href: string; name: string; current: boolean }

const CategoryTabs = ({ tabs, label }: { tabs: Tab[]; label: string }) => {
  const { navigate } = useShutter()

  return (
    <nav aria-label={label} className="mb-20 flex flex-wrap gap-x-9 gap-y-3">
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
            'border-b pb-1.5 text-[14px] uppercase tracking-[0.16em] transition-colors',
            current
              ? 'border-primary text-primary'
              : 'border-transparent text-neutral-500 hover:text-primary'
          )}
        >
          {name}
        </NextLink>
      ))}
    </nav>
  )
}

export default CategoryTabs
