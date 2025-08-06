export default {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './styles/**/*.{css}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--card-bg)',
        foreground: 'var(--card-text)',
        primary: 'var(--primary)',
      },
    },
  },
  plugins: [],
}
