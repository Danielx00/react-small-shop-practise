# Mini Shop

A small e-commerce practice app: browse and filter products, manage a cart, and go through a checkout form.

## Tech stack

- **React 19** + **TypeScript** (strict), bundled with **Vite**
- **React Compiler** for automatic memoization
- **React Router 7** (data router, lazy-loaded routes)
- **Redux Toolkit** for cart state (persisted to `localStorage`)
- **react-hook-form** + **yup** for the checkout form
- **Tailwind CSS 4** with CSS-variable design tokens (light/dark theme)
- **framer-motion** for the cart modal (code-split, loaded on first open)

## Getting started

```sh
npm install
npm run dev
```

## Scripts

| Script                 | What it does                        |
| ---------------------- | ----------------------------------- |
| `npm run dev`          | Start the dev server                |
| `npm run build`        | Type-check and build for production |
| `npm run preview`      | Serve the production build locally  |
| `npm run lint`         | ESLint (type-aware rules)           |
| `npm run format`       | Format all files with Prettier      |
| `npm run format:check` | Check formatting (used in CI)       |

CI (`.github/workflows/ci.yml`) runs lint, format check and build on every pull request.

## Project structure

```
src/
  components/   shared UI (common/) and app frame (layout/)
  config/       shop-wide settings (name, locale, currency)
  context/      React context (theme)
  data/         mock product data
  features/     feature modules: cart, checkout, products
  layouts/      route layouts
  pages/        route components
  schemas/      form validation schemas
  store/        Redux store, slices and typed hooks
  types/        shared TypeScript types
  utils/        helpers and constants
```
