import { create } from 'zustand'
import { fetchCurrencies, fetchBalances } from '@/lib/api'

type Currency = { id: string; name: string; symbol: string; code: string }
type Balance = { id: string; currency_id: number; amount: string }

type State = {
  currencies: Currency[]
  balances: Record<string, string[]>
  page: number
  totalPages: number
  loading: boolean
  search: string
  sort: string
  order: 'asc' | 'desc'
  error: string | null

  setSearch: (value: string) => void
  setSort: (value: string) => void
  setError: (value: string | null) => void
  fetchCurrenciesByPage: (page: number) => void
}

export const useCurrencyStore = create<State>((set, get) => ({
  currencies: [],
  balances: {},
  page: 1,
  totalPages: 1,
  loading: false,
  search: '',
  sort: 'name',
  order: 'asc',
  error: null, // ✅ Eklendi

  setError: (err) => set({ error: err }),

  setSearch: (search) => set({ search, page: 1 }),

  setSort: (sort) => set({ sort }),

  fetchCurrenciesByPage: async (page: number) => {
    const { search, sort, order } = get()
    set({ loading: true, page, error: null })

    try {
      const [newCurrencies, allBalances] = await Promise.all([
        fetchCurrencies({ page, search, sort, order, limit: 20 }),
        fetchBalances(),
      ])

      const grouped = allBalances.reduce((acc: Record<string, string[]>, b: Balance) => {
        const key = String(b.currency_id)
        if (!acc[key]) acc[key] = []
        acc[key].push(b.amount)
        return acc
      }, {})

      const totalPages = 5

      set({
        currencies: newCurrencies,
        balances: grouped,
        totalPages,
        loading: false,
        error: null,
      })
    } catch (e) {
      set({
        loading: false,
        error: e instanceof Error ? e.message : 'Failed to fetch data',
      })
    }
  },
}))
