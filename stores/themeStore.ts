import { create } from 'zustand'

type Theme = 'light' | 'dark'

export type AccountType = 'member' | 'partner' | null

interface ThemeStore {
  theme: Theme
  toggleTheme: () => void
  setTheme: (theme: Theme) => void
  accountType: AccountType
  setAccountType: (type: AccountType) => void
  themeColor: string
  setThemeColor: (color: string) => void
}

export const useThemeStore = create<ThemeStore>((set) => ({
  theme: 'light',
  toggleTheme: () =>
    set((state: ThemeStore) => ({
      theme: state.theme === 'light' ? 'dark' : 'light',
    })),
  setTheme: (theme: Theme) => set({ theme }),
  accountType: null,
  setAccountType: (type) => set({ accountType: type }),
  themeColor: '#2AFC98',
  setThemeColor: (color) => set({ themeColor: color }),
}))
