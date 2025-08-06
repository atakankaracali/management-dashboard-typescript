import './globals.css'
import '../styles/theme.css'
import ThemeWrapper from '../components/ThemeWrapper'
import Header from '../components/Header'

export const metadata = {
  title: 'Moneliq Task',
  description: 'Frontend Assignment',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen transition-colors duration-300 bg-background text-foreground">
        <ThemeWrapper>
          <Header />
          <main className="p-4">{children}</main>
        </ThemeWrapper>
      </body>
    </html>
  )
}
