'use client'
import classNames from 'classnames'
import { motion, useReducedMotion } from 'framer-motion'
import NextLink from 'next/link'
import { useRouter } from 'next/navigation'
import { useOptimistic, useState, useTransition, type ReactNode } from 'react'

type Tab = { href: string; name: string; current: boolean }

const CategoryTabs = ({
  tabs,
  label,
  children
}: {
  tabs: Tab[]
  label: string
  children: ReactNode
}) => {
  const router = useRouter()
  const still = useReducedMotion()
  const [pending, startTransition] = useTransition()
  const current = tabs.find((tab) => tab.current)?.href
  // The underline moves on click, before the new album arrives
  const [active, setActive] = useOptimistic(current)
  const [switched, setSwitched] = useState(false)

  const open = (href: string) => {
    setSwitched(true)
    startTransition(() => {
      setActive(href)
      router.push(href, { scroll: false })
    })
  }

  return (
    <>
      <nav aria-label={label} className="mb-20 flex flex-wrap gap-x-9 gap-y-3">
        {tabs.map(({ href, name }) => (
          <NextLink
            key={href}
            href={href}
            scroll={false}
            aria-current={href === current ? 'page' : undefined}
            onClick={(event) => {
              if (
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey ||
                href === active
              )
                return
              event.preventDefault()
              open(href)
            }}
            className={classNames(
              'relative pb-1.5 text-[14px] uppercase tracking-[0.16em] transition-colors',
              href === active
                ? 'text-primary'
                : 'text-neutral-500 hover:text-primary'
            )}
          >
            {name}
            {href === active && (
              <motion.span
                layoutId="album-tab"
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-px bg-primary"
                transition={
                  still
                    ? { duration: 0 }
                    : { type: 'spring', duration: 0.35, bounce: 0 }
                }
              />
            )}
          </NextLink>
        ))}
      </nav>
      <div
        className={classNames(
          'transition-opacity duration-150',
          pending && 'opacity-0'
        )}
      >
        <div key={current} className={switched ? 'album-enter' : undefined}>
          {children}
        </div>
      </div>
    </>
  )
}

export default CategoryTabs
