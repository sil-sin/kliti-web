import Link from 'next/link'
import { useRouter } from 'next/navigation'

import { useI18n } from '@/components/locale-provider'
import { useAuth } from '@/context/AuthContext'

const itemClass =
  'block w-full px-4 py-2 text-left text-primary transition-colors hover:bg-secondary focus-visible:bg-secondary'

const UserDropdown = ({ id, onClick }: { id: string; onClick: () => void }) => {
  const { logout } = useAuth()
  const { t } = useI18n()
  const router = useRouter()

  const handleLogout = async () => {
    await logout()
    onClick()
    router.push('/auth')
  }

  return (
    <div
      id={id}
      className="z-50 w-full bg-white py-2 lg:rounded-md lg:shadow-lg"
    >
      <Link href="/auth/profile" className={itemClass} onClick={onClick}>
        {t.nav.profile}
      </Link>
      <Link href="/auth/settings" className={itemClass} onClick={onClick}>
        {t.nav.settings}
      </Link>
      <button type="button" className={itemClass} onClick={handleLogout}>
        {t.nav.signOut}
      </button>
    </div>
  )
}

export default UserDropdown
