'use client'

import { useThemeStore } from '../stores/themeStore'
import { MoonIcon, SunIcon } from '@heroicons/react/24/solid'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useThemeStore()

  return (
    <button
      aria-label="Toggle Theme"
      tabIndex={0}
      role="switch"
      onClick={toggleTheme}
      className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gray-200 dark:bg-gray-800 text-primary border border-primary flex items-center justify-center shadow transition duration-200 hover:scale-105"
    >
      {theme === 'light' ? (
        <MoonIcon style={{ width: 24, height: 24 }} className="text-primary" />
      ) : (
        <SunIcon style={{ width: 24, height: 24 }} className="text-primary" />
      )}
    </button>
  )
}
