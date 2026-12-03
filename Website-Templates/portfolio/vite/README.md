# CreatorHub Portfolio — Vite

The Vite frontend for the CreatorHub portfolio template. Public storefront pages share their visual system with the native Next.js app; account and portfolio-review demo data use browser localStorage.

## Run locally

```powershell
npm install
npm run dev
```

No backend or MongoDB setup is needed for the portal demo. Its accounts, sessions, and review requests stay in the current browser and do not sync with the optional standalone API.

## Pages

- `/` — creator shop, newsletter, and product listings
- `/creator/maya-chen` — creator profile
- `/free-resources` and `/free-resources/:slug` — resource library
- `/products/:slug` and `/checkout/:slug` — product details and non-payment checkout preview
- `/newsletters` and `/newsletters/issue-:id` — newsletter archive
- `/search?q=...` — product and newsletter search
- `/services/portfolio-review` — authenticated client review-request form
- `/login` and `/signup` — client auth
- `/dashboard` — client dashboard overview
- `/dashboard/requests` — all of the client's review requests
- `/dashboard/profile` — local demo account details
- `/dashboard/guide` and `/dashboard/help` — portfolio preparation and workspace support
- `/admin/login` — administrator sign-in
- `/admin/setup` — create the first local demo administrator for this browser
- `/admin` — administrator overview
- `/admin/requests` — review and update client requests
- `/admin/clients` — registered creator directory
- `/admin/analytics` and `/admin/workspace` — request insights and workspace guide

The localStorage-based portal is for demonstration only; users can edit browser storage and bypass its role checks. Do not use it as production authentication or authorization. Review requests do not create bookings or process payments.

When a Vite dashboard has no real records, it displays clearly labeled sample clients and review requests. These examples are display-only, are not saved to localStorage, and cannot be changed by admin actions.

## Validate

```powershell
npm run lint
npm run build
npm run docs:buyer-guide
```
