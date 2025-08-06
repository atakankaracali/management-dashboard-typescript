import { act } from 'react'
import { renderHook } from '@testing-library/react'
import { useCurrencyStore } from '../stores/useCurrencyStore'

describe('useCurrencyStore', () => {
  it('sets search value', () => {
    const { result } = renderHook(() => useCurrencyStore())
    act(() => {
      result.current.setSearch('usd')
    })
    expect(result.current.search).toBe('usd')
  })

  it('sets error value', () => {
    const { result } = renderHook(() => useCurrencyStore())
    act(() => {
      result.current.setError('error')
    })
    expect(result.current.error).toBe('error')
  })
})
