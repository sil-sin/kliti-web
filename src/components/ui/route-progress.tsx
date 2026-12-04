'use client'
import { usePathname, useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'

// The App Router has no navigation events, so a page change starts at a click on an
// internal link and ends when the URL changes
const RouteProgress = () => {
  const search = useSearchParams().toString()
  const here = usePathname() + (search ? `?${search}` : '')
  const [from, setFrom] = useState<string | null>(null)

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return
      const link = (event.target as Element).closest?.('a[href]')
      if (
        !(link instanceof HTMLAnchorElement) ||
        link.target === '_blank' ||
        link.hasAttribute('download')
      )
        return
      const url = new URL(link.href)
      const current = location.pathname + location.search
      if (
        url.origin === location.origin &&
        url.pathname + url.search !== current
      )
        setFrom(current)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return from === here ? <div aria-hidden className="route-progress" /> : null
}

export default RouteProgress
