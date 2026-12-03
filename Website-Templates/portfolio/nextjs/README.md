# CreatorHub Portfolio — Next.js

Native Next.js App Router frontend for the CreatorHub portfolio template. It uses dedicated routes, shares its storefront design with the Vite version, and connects account, review-request, and admin dashboard flows to the Express API.

## Run locally

```powershell
npm install
npm run dev
```

## Connect the API

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_PORTFOLIO_API_URL` to the reachable API base URL (local default: `http://localhost:5700/api`). Configure and start the backend with MongoDB before starting Next.js. The backend seeds the admin account from its private `ADMIN_EMAIL` and `ADMIN_PASSWORD`; `/admin/setup` explains that server-managed setup.

The API stores accounts and review requests. Next.js stores only the signed bearer token in browser localStorage and sends it with protected requests; the API enforces account roles. Do not expose backend secrets through `NEXT_PUBLIC_*` variables.

## Routes

The Next.js app includes the same storefront, creator profile, resources, products, newsletter archive, search, and portfolio-review request pages as the Vite app. Its client dashboard includes `/dashboard` (overview), `/dashboard/requests`, `/dashboard/profile`, `/dashboard/guide`, and `/dashboard/help`. The admin dashboard includes `/admin` (overview), `/admin/requests`, `/admin/clients`, `/admin/analytics`, and `/admin/workspace`.

Keep the API URL reachable from the user's browser and allow the Next.js origin in backend `CORS_ORIGINS`. The token is browser-accessible, so use HTTPS and protect the frontend against XSS. Checkout remains a preview and does not process payments.

## Validate

```powershell
npm run typecheck
npm run build
```
