# MarketHub — Next.js

Native Next.js App Router storefront for the MarketHub multi-vendor marketplace. It connects the customer, seller, and administrator experiences to the separate MarketHub API.

## Run locally

```sh
Copy-Item .env.example .env.local
npm install
npm run dev
```

Start the API first; see [`../backend/README.md`](../backend/README.md). Set `NEXT_PUBLIC_MARKETHUB_API_URL` if it is not at `http://localhost:5500/api`. Run `npm run build` for a production build and `npm run typecheck` to check the app-router files.

## Pages

- `/` and `/products` — marketplace home and catalog
- `/products/:slug` — product details, backend ratings/reviews, verified-customer review submission, and hosted Paystack or Stripe checkout
- `/payment/return` — verify the provider result with the backend
- `/login` and `/signup` — customer or seller account access
- `/dashboard` — signed-in customer's order history
- `/vendor/dashboard`, `/vendor/products`, `/vendor/inventory`, `/vendor/orders`, `/vendor/analytics`, and `/vendor/customers` — API-backed seller studio with shop metrics, listings, stock, orders, and performance charts
- `/admin`, `/admin/analytics`, `/admin/vendors`, `/admin/products`, `/admin/orders`, and `/admin/users` — API-backed administrator workspace with role-protected sidebar navigation, charts, vendor management, product inventory, order status, and user directory
- Admins sign in through the shared `/login` page; `/admin/login` redirects there, and backend role checks remain enforced

When a seller API response has no listings or orders, the seller studio displays clearly labeled client-side sample data so the dashboard is not empty. This preview is not sent to or saved by the backend; live API data replaces it once available.

The backend enforces roles independently of page redirects. Checkout is enabled only when the backend has provider credentials and an explicit USD currency configuration; secrets never belong in this Next.js app. Card and bank details are entered on the provider's hosted checkout. See [`../backend/README.md`](../backend/README.md) for provider setup and webhook configuration.
