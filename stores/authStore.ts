import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type AccountType = 'member' | 'partner'

type AuthState = {
  accountType: AccountType | null
  setAccountType: (type: AccountType | null) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accountType: null,
      setAccountType: (type) => set({ accountType: type }),
    }),
    {
      name: 'auth-storage',
    }
  )
)
