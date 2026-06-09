# Keyani Restaurant

A full-featured restaurant website for Keyani Restaurant, Wah Cantt — Pakistan's most-loved family restaurant since 1985. Built with React + Vite, featuring a full menu, cart, WhatsApp ordering, locations, reviews, and more.

## Getting Started (after cloning)

```bash
# Install pnpm if you don't have it
npm install -g pnpm

# Install all dependencies
pnpm install

# Start the development server
pnpm --filter @workspace/keyani-restaurant run dev
```

The site will be available at `http://localhost:<PORT>/keyani-restaurant/`

> **Note:** This project uses **pnpm workspaces**. Use `pnpm install`, not `npm install`.

## Run & Operate

- `pnpm --filter @workspace/keyani-restaurant run dev` — start the restaurant website
- `pnpm --filter @workspace/api-server run dev` — start the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- React 18 + Vite 7
- Routing: wouter
- Animations: framer-motion
- UI: shadcn/ui + Tailwind CSS v4
- Cart: React Context
- Ordering: WhatsApp deep-link checkout
- API: Express 5
- DB: PostgreSQL + Drizzle ORM

## Where things live

- `artifacts/keyani-restaurant/` — the restaurant website (React + Vite)
- `artifacts/api-server/` — the backend API (Express)
- `artifacts/keyani-restaurant/src/data/menuData.ts` — all menu items and prices
- `artifacts/keyani-restaurant/src/pages/` — all pages (Home, Menu, About, Locations, Reviews, Contact)
- `artifacts/keyani-restaurant/src/components/` — Navbar, Footer, CartPanel
- `artifacts/keyani-restaurant/src/context/CartContext.tsx` — cart state
- `attached_assets/` — all uploaded images (logo, food photos, branch photos)

## Features

- Full menu with 11 categories (Breakfast, Ready to Eat, Karahis, Shinwari, B.B.Q, Tawa Special, Soup, Fish, Sides, Desserts, Drinks)
- Category filter on menu page
- Add-to-cart with quantity controls
- WhatsApp checkout — sends a formatted order message
- Dish of the Day (rotates daily)
- Signature drinks promo section
- Locations with real branch photos and accurate opening hours
- Customer reviews
- Fully responsive — mobile and desktop
- Dark warm restaurant theme (amber primary)

## User preferences

- Credit line: "Designed & Developed by NZK" in the footer
- WhatsApp ordering number: 03025202020 (Aslam Market), 03022264444 (GT Road)
- Dark theme only — no light/dark toggle
