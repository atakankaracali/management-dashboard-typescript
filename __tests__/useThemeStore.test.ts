import { act } from 'react'
import { renderHook } from '@testing-library/react'
import { useThemeStore } from '../stores/themeStore'

describe('useThemeStore', () => {
  it('sets account type', () => {
    const { result } = renderHook(() => useThemeStore())
    act(() => {
      result.current.setAccountType('partner')
    })
    expect(result.current.accountType).toBe('partner')
  })

  it('toggles theme', () => {
    const { result } = renderHook(() => useThemeStore())
    const initialTheme = result.current.theme
    act(() => {
      result.current.toggleTheme()
    })
    expect(result.current.theme).not.toBe(initialTheme)
  })
})
