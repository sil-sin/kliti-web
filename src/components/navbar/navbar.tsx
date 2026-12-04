'use client'
import classNames from 'classnames'
import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import { useI18n } from '@/components/locale-provider'
import ButtonLink from '@/components/ui/link'
import UserDropdown from '@/components/ui/user-dropdown'
import Wordmark from '@/components/ui/wordmark'
import { useAuth } from '@/context/AuthContext'
import useResetOnResize from '@/hooks/useResetOnResize'
import { locales, type Locale } from '@/lib/i18n'

// Outside the component: the React compiler rejects writing a global inside one
const setLocaleCookie = (locale: Locale) => {
  document.cookie = `lang=${locale}; path=/; max-age=31536000; samesite=lax`
}

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isShowUserDropdown, setShowUserDropdown] = useState(false)

  const router = useRouter()
  const { locale, t } = useI18n()
  const currentPage = usePathname()
  const isHome = currentPage === '/'
  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev)
    setShowUserDropdown(false)
  }

  const resetStates = () => {
    setIsMenuOpen(false)
    setShowUserDropdown(false)
  }

  useResetOnResize(resetStates)
  const { user, loading } = useAuth()
  const [isAdmin, setIsAdmin] = useState(false)

  // Check if user is admin
  useEffect(() => {
    const checkAdmin = async () => {
      if (user) {
        try {
          const token = await user.getIdTokenResult()
          setIsAdmin(token.claims.role === 'admin')
        } catch (error) {
          console.error('Error checking admin status:', error)
        }
      } else {
        setIsAdmin(false)
      }
    }
    checkAdmin()
  }, [user])

  const navLinks = [
    { name: t.nav.portfolio, page: '/portfolio' },
    { name: t.nav.about, page: '/about' },
    { name: t.nav.contact, page: '/contact' }
  ]

  const chooseLocale = (next: Locale) => {
    setLocaleCookie(next)
    router.refresh()
  }

  // Add admin dashboard link for admin users
  const adminNavLinks = isAdmin
    ? [{ name: t.nav.dashboard, page: '/admin/dashboard' }, ...navLinks]
    : navLinks

  const handleLinkClick = () => {
    setIsMenuOpen(false)
    setShowUserDropdown(false)
  }

  const accountRef = useRef<HTMLDivElement>(null)
  const accountButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isShowUserDropdown) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setShowUserDropdown(false)
      accountButtonRef.current?.focus()
    }
    const onPointerDown = (e: PointerEvent) => {
      if (!accountRef.current?.contains(e.target as Node)) {
        setShowUserDropdown(false)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [isShowUserDropdown])

  const itemClass = classNames(
    'py-2 text-[15px] underline-offset-[6px]',
    (!isHome || isMenuOpen) && 'text-primary'
  )

  return (
    <header
      className={classNames(
        'z-50',
        isHome ? 'absolute inset-x-0 top-0' : 'relative bg-background',
        isHome && (isMenuOpen ? 'bg-background text-primary' : 'text-white')
      )}
    >
      <nav
        aria-label="Main"
        className="flex items-center justify-between gap-8 px-4 py-5 md:px-10 xl:px-[10%]"
      >
        <Wordmark className="text-[17px]" />

        <div
          className={classNames(
            'lg:flex lg:flex-row lg:items-center lg:gap-8',
            isMenuOpen
              ? 'absolute left-0 top-full flex w-full flex-col gap-2 bg-background px-5 pb-6 pt-2 text-foreground shadow-lg'
              : 'hidden'
          )}
        >
          {adminNavLinks.map(({ name, page }) => (
            <Link
              key={page}
              href={page}
              aria-current={currentPage === page ? 'page' : undefined}
              className={classNames(
                itemClass,
                currentPage === page ? 'underline' : 'hover:underline'
              )}
              onClick={handleLinkClick}
            >
              {name}
            </Link>
          ))}
          <div ref={accountRef} className="relative">
            <button
              ref={accountButtonRef}
              type="button"
              aria-expanded={user ? isShowUserDropdown : undefined}
              aria-controls={user ? 'account-menu' : undefined}
              className={classNames(itemClass, 'hover:underline', {
                invisible: loading
              })}
              onClick={() => {
                if (user) {
                  setShowUserDropdown(!isShowUserDropdown)
                } else {
                  router.push('/auth')
                  handleLinkClick()
                }
              }}
            >
              {user ? user.displayName || t.nav.account : t.nav.signIn}
            </button>
            {isShowUserDropdown && (
              <div className="my-2 w-full lg:absolute lg:right-0 lg:w-48">
                <UserDropdown id="account-menu" onClick={handleLinkClick} />
              </div>
            )}
          </div>

          <ButtonLink
            href="/contact#book"
            variant="dark"
            size="sm"
            className="h-10 px-5 text-[15px]"
            onClick={handleLinkClick}
          >
            {t.nav.book}
          </ButtonLink>
          <div
            role="group"
            aria-label={t.nav.language}
            className="flex gap-3 py-2"
          >
            {locales.map((code) => (
              <button
                key={code}
                type="button"
                lang={code}
                aria-pressed={code === locale}
                onClick={() => chooseLocale(code)}
                className={classNames(
                  'text-[15px] uppercase underline-offset-[6px]',
                  code === locale ? 'underline' : 'opacity-70 hover:opacity-100'
                )}
              >
                {code}
              </button>
            ))}
          </div>
        </div>
        <button
          aria-label={isMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
          aria-expanded={isMenuOpen}
          type="button"
          className="lg:hidden"
          onClick={toggleMenu}
        >
          {isMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </nav>
    </header>
  )
}

export default Navbar
