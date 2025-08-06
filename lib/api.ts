const BASE_URL = 'https://653fb0ea9e8bd3be29e10cd4.mockapi.io/api/v1'

export async function fetchCurrencies({
  page = 1,
  limit = 100,
  sort = 'name',
  order = 'asc',
}: {
  page?: number
  limit?: number
  search?: string
  sort?: string
  order?: 'asc' | 'desc'
}) {
  const url = new URL(`${BASE_URL}/currencies`)
  url.searchParams.append('page', page.toString())
  url.searchParams.append('limit', limit.toString())
  url.searchParams.append('sortBy', sort)
  url.searchParams.append('order', order)

  const res = await fetch(url.toString(), {
    headers: { 'content-type': 'application/json' },
  })
  if (!res.ok) throw new Error('Failed to fetch currencies')
  return res.json()
}

export async function fetchBalances() {
  const res = await fetch(`${BASE_URL}/balances`, {
    headers: { 'content-type': 'application/json' },
  })
  if (!res.ok) throw new Error('Failed to fetch balances')
  return res.json()
}

export async function fetchCurrencyById(id: string) {
  const res = await fetch(`${BASE_URL}/currencies/${id}`, {
    headers: { 'content-type': 'application/json' },
  })
  if (!res.ok) throw new Error('Failed to fetch currency detail')
  return res.json()
}

export async function fetchBalanceByCurrencyId(currencyId: string) {
  const res = await fetch(
    `https://653fb0ea9e8bd3be29e10cd4.mockapi.io/api/v1/balances?currency_id=${currencyId}`,
    {
      headers: { 'content-type': 'application/json' },
    }
  )

  if (!res.ok) {
    throw new Error('Failed to fetch balances by currency ID')
  }

  const data = await res.json()
  return Array.isArray(data) ? data : []
}
