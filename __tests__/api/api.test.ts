import { fetchCurrencies } from '../../lib/api'
import 'whatwg-fetch'

describe('API: fetchCurrencies', () => {
  it('returns currency data', async () => {
    const data = await fetchCurrencies({ page: 1, limit: 10 })
    expect(Array.isArray(data)).toBe(true)
  })
})
