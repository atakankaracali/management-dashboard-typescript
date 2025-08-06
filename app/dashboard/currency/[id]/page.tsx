'use client'

import { useEffect, useState } from 'react'
import { fetchCurrencyById, fetchBalanceByCurrencyId } from '@/lib/api'
import styles from './detail.module.css'
import Link from 'next/link'
import Loader from '@/components/Loader'
import { useParams } from 'next/navigation'

export default function CurrencyDetail() {
  const params = useParams()
  const id = params?.id as string

  const [currency, setCurrency] = useState<{
    name?: string
    symbol?: string
    code?: string
    balance?: number
  } | null>(null)
  const [balances, setBalances] = useState<Array<{ currency_id: string; amount: number | string }>>(
    []
  )
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      setLoading(true)
      try {
        const [currencyData, balancesData] = await Promise.all([
          fetchCurrencyById(id),
          fetchBalanceByCurrencyId(id),
        ])
        setCurrency(currencyData)
        setBalances(balancesData)
      } catch {
        // Optionally handle error, no console log for lint
      } finally {
        setLoading(false)
      }
    }

    if (id) fetchData()
  }, [id])

  const currencyIdNum = Number(id)

  const filtered = balances.filter((b) => Number(b.currency_id) === currencyIdNum)

  const totalAmount = filtered.length
    ? filtered
        .reduce(
          (sum: number, b: { amount: number | string }) => sum + parseFloat(b.amount.toString()),
          0
        )
        .toLocaleString(undefined, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })
    : null

  if (loading || !currency) {
    return (
      <main className={styles.container}>
        <Loader />
      </main>
    )
  }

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
      <div className={styles.wrapper}>
        <div className={styles.header}>
          <Link href="/dashboard" className={styles.backLink}>
            ← Back to Dashboard
          </Link>
        </div>

        <div className={styles.card}>
          <h1 className={styles.title}>{currency.name}</h1>
          <div className={styles.info}>
            <p>
              <span className={styles.label} role="text" aria-label="Symbol">
                Symbol:
              </span>{' '}
              <span aria-label="Currency symbol">{currency.symbol}</span>
            </p>
            <p>
              <span className={styles.label} role="text" aria-label="Code">
                Code:
              </span>{' '}
              <span aria-label="Currency code">{currency.code}</span>
            </p>
            <p>
              <span className={styles.label} role="text" aria-label="Balance">
                Balance:
              </span>{' '}
              {totalAmount !== null ? (
                <span style={{ color: 'var(--primary)' }}>{totalAmount}</span>
              ) : (
                <span style={{ color: 'gray' }}>Not available</span>
              )}
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
