import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import React from 'react'
import LoginForm from '../components/LoginForm'

describe('LoginForm', () => {
  it('renders login form inputs and buttons', () => {
    render(<LoginForm />)
    expect(screen.getByLabelText(/Email/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/Password/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/Continue Login/i)).toBeInTheDocument()
  })

  it('shows error if no account type selected', () => {
    render(<LoginForm />)
    fireEvent.click(screen.getByLabelText(/Continue Login/i))
    expect(screen.getByText(/Please select an account type/i)).toBeInTheDocument()
  })

  it('switches to OTP step on valid login', async () => {
    render(<LoginForm />)
    fireEvent.click(screen.getByLabelText(/Select Member Account/i))
    fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: 'member@valid.email' } })
    fireEvent.change(screen.getByLabelText(/Password/i), { target: { value: 'Member123!' } })
    fireEvent.click(screen.getByLabelText(/Continue Login/i))
    await screen.findByLabelText(/Enter OTP/i)
    expect(screen.getByLabelText(/Enter OTP/i)).toBeInTheDocument()
  })
})
