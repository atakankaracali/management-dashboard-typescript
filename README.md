# Moneliq Task: Next.js Frontend

Moneliq is a modern, accessible, and fully tested currency management dashboard built with Next.js, TypeScript, Tailwind CSS, and Zustand. It features OTP login, dark and light theming, and a fast, responsive user experience.

Deployment: https://management-monaliq.vercel.app/

---

## Features

- Light and dark theme support
- Two account types: Member (#2AFC98), Partner (#119DA4)
- OTP-based secure login flow
- Infinite scroll, live search, and sorting for currencies and balances
- Modular, reusable components
- Global state management with Zustand
- Robust error handling for API and user input
- Accessible UI: semantic HTML, ARIA, keyboard navigation
- Unit and functional tests (components, hooks, mocks)
- Prettier, ESLint, Husky pre-commit hook
- CI/CD pipeline with GitHub Actions

---

## Tech Stack

- Next.js 15+
- Tailwind CSS v4+
- Zustand
- HeroUI icons
- Jest & Testing Library
- GitHub Actions

---

## Getting Started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Testing & Quality

Run tests, lint, format, and view coverage:

```bash
npm test         # Run all tests
npm run lint     # Lint the code
npm run format   # Format codebase
npm run coverage # Show coverage report
```

---

## Architecture Highlights

| Layer        | Description                                 |
|--------------|---------------------------------------------|
| app/         | App routing and page components (Next.js 15) |
| components/  | UI components with scoped styles             |
| stores/      | Zustand stores (auth, theme, currency)       |
| lib/         | API utilities and helper functions           |
| styles/      | CSS Modules and Tailwind overrides           |
| types/       | TypeScript types                             |

---

## Demo Credentials

Member
Email: member@valid.email
Password: Member123!
OTP: 151588

Partner
Email: partner@valid.email
Password: Partner123!
OTP: 262699

---

## API Info

Base URL: [https://653fb0ea9e8bd3be29e10cd4.mockapi.io/api/v1](https://653fb0ea9e8bd3be29e10cd4.mockapi.io/api/v1)
MockAPI Docs: [https://mockapi.io/docs](https://mockapi.io/docs)

---

## Contributing

1. Fork this repository
2. Create a new branch: `feat/your-feature`
3. Commit changes with clear, descriptive messages
4. Open a pull request

---

