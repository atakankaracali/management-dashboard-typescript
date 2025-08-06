'use client'
import React from 'react'

import Link from 'next/link'
import { Currency } from '@/types/currency'
import { useCurrencyStore } from '@/stores/useCurrencyStore'
import styles from '../styles/currency.module.css'

export default function CurrencyCard({ currency }: { currency: Currency }) {
  const balances = useCurrencyStore((state) => state.balances)
  const balanceList = balances[String(currency.id)] || []
  const total =
    balanceList.length > 0
      ? balanceList.reduce((sum, amount) => sum + parseFloat(amount), 0).toFixed(2)
      : '0.00'

  return (
    <Link href={`/dashboard/currency/${currency.id}`}>
      <div className={styles.card}>
        <h3 className={styles.title}>{currency.name}</h3>
        <p className={styles.symbol}>
          {currency.symbol} ({currency.code})
        </p>
        <p className={styles.balance}>Balance: {balanceList.length > 0 ? total : '0.00'}</p>
      </div>
    </Link>
  )
}
