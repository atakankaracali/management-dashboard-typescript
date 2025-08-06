'use client'
import React from 'react'

import { useEffect } from 'react'
import { useCurrencyStore } from '@/stores/useCurrencyStore'
import CurrencyCard from '@/components/CurrencyCard'
import Loader from '@/components/Loader'
import styles from './dashboard.module.css'

export default function DashboardPage() {
  const { currencies, page, totalPages, loading, error, fetchCurrenciesByPage, search, setSearch } =
    useCurrencyStore()

  useEffect(() => {
    fetchCurrenciesByPage(page)
  }, [page, search, fetchCurrenciesByPage])

  const filteredCurrencies = currencies.filter(
    (currency) =>
      (currency.name?.toLowerCase() || '').includes(search.toLowerCase()) ||
      (currency.code?.toLowerCase() || '').includes(search.toLowerCase()) ||
      (currency.symbol?.toLowerCase() || '').includes(search.toLowerCase())
  )

  const accountType =
    typeof window !== 'undefined'
      ? window.localStorage.getItem('accountType') || 'member'
      : 'member'
  const mainStyle = {
    background:
      accountType === 'partner'
        ? 'linear-gradient(135deg, #e6fafd 0%, #119DA4 100%)'
        : 'linear-gradient(135deg, #eafcf4 0%, #2AFC98 100%)',
    minHeight: '100vh',
    transition: 'background 0.3s',
  }
  return (
    <main className={styles.container} style={mainStyle}>
      <header className={styles.header}>
        <h1 className={styles.title}>Currency Dashboard</h1>
      </header>

      <section aria-label="Search currencies" className={styles.searchSection} role="search">
        <label htmlFor="currency-search" className="sr-only">
          Search currencies
        </label>
        <input
          id="currency-search"
          type="text"
          className={styles.searchInput}
          placeholder="Search currencies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search currencies"
          aria-describedby="currency-search-desc"
          tabIndex={0}
        />
        <span id="currency-search-desc" className="sr-only">
          Type to filter currencies by name or code
        </span>
      </section>

      {loading && <Loader />}

      {!loading && error && (
        <p className={`${styles.loaded} text-red-500`} role="alert" aria-live="assertive">
          Error loading currencies. Try again.
        </p>
      )}

      {!loading && !error && (
        <>
          <section
            className={styles.grid}
            aria-label="Currency list"
            role="list"
            tabIndex={0}
            data-testid="currency-grid"
          >
            {filteredCurrencies.map((currency) => (
              <CurrencyCard key={currency.id} currency={currency} />
            ))}
          </section>

          {filteredCurrencies.length === 0 && (
            <p className={styles.loaded} role="status" aria-live="polite">
              No data found
            </p>
          )}

          {totalPages > 1 && (
            <nav className={styles.pagination} aria-label="Pagination Navigation">
              {Array.from({ length: totalPages }, (_, i) => {
                const pageNum = i + 1
                return (
                  <button
                    key={pageNum}
                    className={`${styles.pageButton} ${page === pageNum ? styles.activePage : ''}`}
                    onClick={() => fetchCurrenciesByPage(pageNum)}
                    aria-current={page === pageNum ? 'page' : undefined}
                    aria-label={`Go to page ${pageNum}`}
                  >
                    {pageNum}
                  </button>
                )
              })}
            </nav>
          )}
        </>
      )}
    </main>
  )
}
