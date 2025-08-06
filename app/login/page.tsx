import LoginForm from '../../components/LoginForm'
import '../../styles/login.css'

export default function LoginPage() {
  // Account type'ı localStorage'dan veya member olarak al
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
    <main className="login-page" style={mainStyle}>
      <LoginForm />
    </main>
  )
}
