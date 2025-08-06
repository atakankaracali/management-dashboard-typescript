'use client'

import { useAuthStore } from '@/stores/authStore'
import ThemeToggle from './ThemeToggle'
import styles from '../styles/Header.module.css'
import { useRouter, usePathname } from 'next/navigation'

export default function Header() {
  const accountType = useAuthStore((state) => state.accountType)
  const setAccountType = useAuthStore((state) => state.setAccountType)
  const router = useRouter()
  const pathname = usePathname()

  const handleLogout = () => {
    setAccountType(null)
    router.push('/login')
  }

  return (
    <header className={styles.header}>
      <h1 className={styles.logo}>Moneliq</h1>
      <div className={styles.actions}>
        {accountType && pathname.startsWith('/dashboard') && (
          <div className={styles.authInfo}>
            <span className={styles.accountText}>
              Logged in as <strong>{accountType}</strong>
            </span>
            <button
              onClick={handleLogout}
              className={styles.logout}
              aria-label="Logout"
              tabIndex={0}
              role="button"
            >
              Logout
            </button>
          </div>
        )}
        <ThemeToggle />
      </div>
    </header>
  )
}
