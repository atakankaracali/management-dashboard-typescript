'use client'

import { useEffect, useState } from 'react'
import { useThemeStore } from '../stores/themeStore'

export default function ThemeWrapper({ children }: { children: React.ReactNode }) {
  const { theme, accountType } = useThemeStore()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    const body = document.body

    root.classList.remove('light', 'dark', 'member-theme', 'partner-theme')

    root.classList.add(theme)

    if (accountType) {
      root.classList.add(`${accountType}-theme`)

      body.style.setProperty('--primary', accountType === 'partner' ? '#119DA4' : '#2AFC98')
      body.style.setProperty('--primary-member', '#2AFC98')
      body.style.setProperty('--primary-partner', '#119DA4')
      body.style.background =
        accountType === 'partner'
          ? 'linear-gradient(135deg, #e6fafd 0%, #119DA4 100%)'
          : 'linear-gradient(135deg, #eafcf4 0%, #2AFC98 100%)'
    }

    setMounted(true)
  }, [theme, accountType])

  if (!mounted) return <div className="text-center p-10">Loading theme...</div>

  return <>{children}</>
}
