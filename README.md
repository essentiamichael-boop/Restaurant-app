# Essential Restaurant — Frontend Prototype

A mobile-first React + TypeScript + Vite PWA-ready ordering prototype.

## Run locally
1. Install Node.js (LTS).
2. Open this folder in VS Code / terminal.
3. Run `npm install`
4. Run `npm run dev`
5. Open the local URL printed by Vite.

## Build
- `npm run build`
- `npm run preview`

## What's implemented
- Home, category browsing, search, product detail sheet, add-ons, cart, checkout demo, and local demo order history.
- Cart persistence in localStorage.
- Centralised business configuration (`src/config/business.ts`).
- Centralised product catalogue (`src/data/products.ts`).
- Order service seam (`src/services/orders.ts`) ready to replace with a real API.
- NGN currency formatting and totals.
- Responsive bottom navigation, reduced-motion support and PWA manifest.

## Important prototype boundaries
No backend, payment processing, live order transmission, staff dashboard, delivery dispatch or tracking is connected. Checkout creates a local demo order only. Product images are remote Unsplash placeholders and require replacement with the restaurant's actual approved photography. Prices are sample values and must be confirmed.

## Backend integration plan
Replace `createDemoOrder()` in `src/services/orders.ts` with a POST request to the future order API. Keep UI components calling the service rather than calling fetch directly. Add server-side product/price validation, authenticated staff order management, verified payment webhooks, delivery zone rules and notification services in the production phase.

## Configuration
- Business name and hours: `src/config/business.ts`
- Menu items, images and sample prices: `src/data/products.ts`
- Cart persistence: `src/services/storage.ts`
- Demo order creation: `src/services/orders.ts`

PWA manifest, app icons and service-worker generation are configured through `vite-plugin-pwa`. Test installation and offline behaviour on the chosen hosting target before presenting it as production-ready.
