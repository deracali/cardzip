# MarketHub marketplace preview

A responsive, multi-page marketplace storefront built with React and Vite. It includes a storefront, search and category results, product details and reviews, seller shops, deals, a wishlist, a shopping bag, checkout, account forms, and help pages.

## Run locally

```sh
npm install
npm run dev
```

The Vite storefront is a standalone static-data preview. Its demo accounts, vendor applications, listings, orders, shopping bag, and wishlist are stored in this browser's `localStorage`; it does not call the MarketHub API. Clearing this site's local storage resets the preview data. The separate API-backed implementation is in [`../nextjs`](../nextjs/README.md).

## Marketplace roles

- Customers and sellers can create browser-local demo accounts and view their local order/listing data.
- Sellers apply through signup; a local demo administrator can approve them.
- Sellers use a dedicated studio at `/vendor/dashboard`, with separate products, inventory, orders, analytics, and customers pages.
- Administrators use the shared `/login` form and role-protected `/admin` workspace, with overview, analytics, vendor, product, order, and user pages.

The Vite preview includes clearly labeled, non-charge sample orders so seller and admin charts have data on first launch. New checkout activity is also stored in localStorage only; it does not charge a payment method, contact a backend, or provide production authentication. Demo credentials are listed in the marketplace service; do not use real or sensitive data in this preview.

## Available checks

```sh
npm run lint
npm run build
```

## Buyer guide

The printable guide is in [`../docs/MARKETHUB-BUYER-GUIDE.pdf`](../docs/MARKETHUB-BUYER-GUIDE.pdf). To regenerate it after editing the Markdown source, run `npm run docs:buyer-guide`.

Product photography is loaded from Unsplash. A production deployment should use licensed, locally managed product imagery.

Run the local state checks with `npm test`.
