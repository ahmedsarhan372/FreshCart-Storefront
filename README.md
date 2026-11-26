# FreshCart Storefront

A responsive grocery e-commerce storefront built with React, TypeScript, and Vite. The app uses the Route Egypt E-commerce API and follows the feature-oriented workflow and tooling used in [SocialMediaApp](https://github.com/ahmedsarhan372/SocialMediaApp).

## Features

- Account registration, sign in, forgot password, reset password, and protected account pages
- Responsive home page with product discovery and catalog navigation
- Product, category, and brand listings with detail views
- Cart and wishlist display and management
- Cash-on-delivery and Stripe checkout flows
- Customer order history
- Form validation with React Hook Form and Zod
- Server state and request caching with TanStack Query
- Axios API client with authentication token handling
- Hash-based routes for static hosting compatibility

## Tech stack

- React 19 + TypeScript
- Vite
- React Router
- TanStack Query
- Axios
- React Hook Form + Zod
- Tailwind CSS 4
- Lucide React

## Getting started

### Requirements

Install Node.js (LTS) with npm.

### Install and run

```bash
npm install
npm run dev
```

Vite starts the development server at `http://localhost:5173`.

### Environment configuration

The app uses the Route Egypt API by default. To override the API base URL, copy the example environment file and edit the value:

```bash
cp .env.example .env.local
```

```env
VITE_API_URL=https://ecommerce.routemisr.com/api/v1
```

In Windows PowerShell, use `Copy-Item .env.example .env.local` instead of `cp` if needed. Never commit real credentials or private environment files.

## Available scripts

| Command                | Purpose                                               |
| ---------------------- | ----------------------------------------------------- |
| `npm run dev`          | Start the local Vite development server               |
| `npm run build`        | Type-check and create the production build in `dist/` |
| `npm run preview`      | Preview the production build locally                  |
| `npm run lint`         | Run ESLint                                            |
| `npm run format`       | Format source and root configuration files            |
| `npm run format:check` | Check formatting without changing files               |

## Project structure

```text
src/
├── api/          # Axios client, API services, and query keys
├── components/   # Shared auth, layout, and UI components
├── context/      # Authentication context and provider
├── hooks/        # Catalog, commerce, and auth hooks
├── pages/        # Auth and storefront page groups
├── schemas/      # Zod form schemas
├── types/        # Shared TypeScript types
├── App.tsx       # Router and application providers
├── index.css     # Global styles
└── main.tsx      # Application entry point
```

## Routes

The app uses hash-based URLs (for example, `/#/products`) so it can be hosted on static platforms without server-side route rewrites.

| Area           | Routes                                                        |
| -------------- | ------------------------------------------------------------- |
| Store          | `/`, `/products`, `/products/:id`                             |
| Categories     | `/categories`, `/categories/:id`                              |
| Brands         | `/brands`, `/brands/:id`                                      |
| Authentication | `/login`, `/register`, `/forgot-password`, `/change-password` |
| Shopping       | `/cart`, `/wishlist`, `/checkout`                             |
| Account        | `/account`, `/orders`                                         |

## API

The API base URL is configured in `VITE_API_URL` and defaults to the Route Egypt E-commerce API. Requests are grouped under `src/api/`; TanStack Query hooks live under `src/hooks/`. Authenticated requests use the saved session token.

## Production build

```bash
npm run build
npm run preview
```

The static production output is written to `dist/`.
