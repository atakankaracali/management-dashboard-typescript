'use client'
import React from 'react'

import { useState, useEffect } from 'react'
import { useAuthStore } from '../stores/authStore'
import { useThemeStore } from '../stores/themeStore'
import Loader from './Loader'
import '../styles/login.css'

const CREDENTIALS = {
  member: {
    email: 'member@valid.email',
    password: 'Member123!',
    otp: '151588',
  },
  partner: {
    email: 'partner@valid.email',
    password: 'Partner123!',
    otp: '262699',
  },
}

export default function LoginForm() {
  const accountType = useAuthStore((state) => state.accountType)
  const setAccountType = useAuthStore((state) => state.setAccountType)
  const setThemeAccountType = useThemeStore((state) => state.setAccountType)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [step, setStep] = useState<'login' | 'otp'>('login')
  const [otp, setOtp] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (accountType) {
      setThemeAccountType(accountType)
    }
  }, [accountType, setThemeAccountType])

  const handleLogin = () => {
    if (!accountType) {
      setError('Please select an account type.')
      return
    }

    setIsLoading(true)

    setTimeout(() => {
      const creds = CREDENTIALS[accountType]
      if (email === creds.email && password === creds.password) {
        setStep('otp')
        setError('')
      } else {
        setError('Invalid email or password.')
      }
      setIsLoading(false)
    }, 600)
  }

  const handleOtp = () => {
    if (!accountType) {
      setError('Please select an account type.')
      return
    }

    setIsLoading(true)

    setTimeout(() => {
      const creds = CREDENTIALS[accountType]
      if (otp === creds.otp) {
        window.location.href = '/dashboard'
      } else {
        setError('Invalid OTP.')
      }
      setIsLoading(false)
    }, 600)
  }

  return (
    <div className="login-form">
      <h1 className="login-title">Login</h1>

      <div className="account-switch" role="radiogroup" aria-label="Account Type">
        <button
          className={`account-switch-button${accountType === 'member' ? ' active' : ''}`}
          aria-checked={accountType === 'member'}
          aria-label="Select Member Account"
          tabIndex={0}
          onClick={() => {
            setAccountType('member')
            setThemeAccountType('member')
          }}
        >
          Member
        </button>
        <button
          className={`account-switch-button${accountType === 'partner' ? ' active partner' : ''}`}
          aria-checked={accountType === 'partner'}
          aria-label="Select Partner Account"
          tabIndex={0}
          onClick={() => {
            setAccountType('partner')
            setThemeAccountType('partner')
          }}
        >
          Partner
        </button>
      </div>

      {step === 'login' && (
        <>
          <label htmlFor="email" className="sr-only">
            Email
          </label>
          <input
            id="email"
            className="login-input"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-label="Email"
            aria-invalid={!!error && step === 'login'}
            tabIndex={0}
            autoComplete="username"
          />
          <label htmlFor="password" className="sr-only">
            Password
          </label>
          <input
            id="password"
            className="login-input"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-label="Password"
            aria-invalid={!!error && step === 'login'}
            tabIndex={0}
            autoComplete="current-password"
          />
          <button
            className="login-button"
            onClick={handleLogin}
            disabled={isLoading}
            aria-label="Continue Login"
            tabIndex={0}
          >
            {isLoading ? <Loader /> : 'Continue'}
          </button>
        </>
      )}

      {step === 'otp' && (
        <>
          <label htmlFor="otp" className="sr-only">
            OTP
          </label>
          <input
            id="otp"
            className="login-input"
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            aria-label="Enter OTP"
            aria-invalid={!!error && step === 'otp'}
            tabIndex={0}
            autoComplete="one-time-code"
          />
          <button
            className="login-button"
            onClick={handleOtp}
            disabled={isLoading}
            aria-label="Verify OTP"
            tabIndex={0}
          >
            {isLoading ? <Loader /> : 'Verify'}
          </button>
        </>
      )}

      {error && <p className="error">{error}</p>}
    </div>
  )
}
