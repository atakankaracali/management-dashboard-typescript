import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import React from 'react'

jest.mock('../../stores/useCurrencyStore', () => ({
  useCurrencyStore: () => ({
    currencies: [{ id: '1', name: 'USD', symbol: '$', code: 'USD' }],
    balances: {},
    page: 1,
    totalPages: 1,
    loading: false,
    error: null,
    fetchCurrenciesByPage: jest.fn(),
    search: '',
    setSearch: jest.fn(),
    sort: 'name',
    order: 'asc',
    setSort: jest.fn(),
    setError: jest.fn(),
  }),
}))
import DashboardPage from '../../app/dashboard/page'

describe('DashboardPage Integration', () => {
  it('renders search input and currency list', () => {
    // Store'u mockla
    jest.mock('../../stores/useCurrencyStore', () => ({
      useCurrencyStore: () => ({
        currencies: [{ id: '1', name: 'USD', symbol: '$', code: 'USD' }],
        balances: {},
        page: 1,
        totalPages: 1,
        loading: false,
        error: null,
        fetchCurrenciesByPage: jest.fn(),
        search: '',
        setSearch: jest.fn(),
        sort: 'name',
        order: 'asc',
        setSort: jest.fn(),
        setError: jest.fn(),
      }),
    }))
    render(<DashboardPage />)
    const searchInputs = screen.getAllByLabelText(/Search currencies/i)
    expect(searchInputs.length).toBeGreaterThan(0)
    expect(screen.getByTestId('currency-grid')).toBeInTheDocument()
  })
})
