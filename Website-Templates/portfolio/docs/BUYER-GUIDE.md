# CreatorHub Portfolio buyer guide

This guide covers the CreatorHub Portfolio storefront, its two frontend choices, the separate backend, client/admin workflows, project layout, setup, launch limitations, and Cardzip buyer license summary. The generated PDF includes the Cardzip logo on every page and the approved Cardzip signature on the final page.

## What is included

- **Vite frontend** — React storefront and custom route handling under `vite/`.
- **Next.js frontend** — native App Router pages under `nextjs/`, using the same creator storefront presentation.
- **Backend** — optional standalone Express and MongoDB API under `backend/`, including client and admin roles, account handling, review requests, and tests.
- **Documentation** — this source, generated PDF, and `assets/` containing the Cardzip logo and signature.

The Vite portal is a browser-local demo and does not require the backend. The Next.js portal calls the Express API for authentication, account data, review requests, and admin dashboards; it requires the backend and MongoDB. Next.js stores the signed bearer token in browser localStorage, while account and request records remain on the backend.

## Client and administrator workflows

Clients register at `/signup`, sign in at `/login`, and use the sidebar on `/dashboard` to view an overview, track requests at `/dashboard/requests`, see their account at `/dashboard/profile`, prepare with `/dashboard/guide`, or read common answers at `/dashboard/help`. In Next.js, these workflows read/write through the API; Vite's examples remain display-only. Each request can include an optional portfolio URL and a description of the feedback they want.

For Next.js, the backend seeds the administrator from private `ADMIN_EMAIL` and `ADMIN_PASSWORD` values; `/admin/setup` explains this server-managed setup. Administrators sign in at `/admin/login` and use the `/admin` sidebar to view an overview, manage requests at `/admin/requests`, browse clients at `/admin/clients`, review API-backed status totals at `/admin/analytics`, or follow the `/admin/workspace` guide. The backend enforces authorization for protected API requests. Vite's local admin is a browser-only demo and is not production security.

The portfolio review form records a request only; it does not create a calendar booking. The product checkout remains a preview and does not collect card details or process payment.

## Setup summary

1. Choose `vite/` for the local demo or `nextjs/` for the API-backed portal.
2. For Next.js, copy `nextjs/.env.example` to `nextjs/.env.local` and configure `NEXT_PUBLIC_PORTFOLIO_API_URL`.
3. Configure `backend/.env` with MongoDB, a private `JWT_SECRET` of at least 32 characters, administrator credentials, and the appropriate `CORS_ORIGINS`; start the backend, then Next.js.
4. Visit `/signup` to create an API-backed client account. Set the admin credentials in backend environment variables; `/admin/setup` links to admin sign-in and explains the process.
5. Before production, use HTTPS, keep backend secrets server-side, protect the frontend against XSS, and configure production CORS and database backups.

The complete guide is [`CREATORHUB-PORTFOLIO-BUYER-GUIDE.pdf`](./CREATORHUB-PORTFOLIO-BUYER-GUIDE.pdf). After changing the guide, regenerate it from `vite/` with `npm run docs:buyer-guide`.

## Cardzip buyer license summary

The buyer’s order and sale record determine which project packages are included. A frontend-only order covers the purchased frontend; a full-stack order includes the backend only when expressly listed. The ordinary license permits use and modification of the included files for one end product, subject to the purchase terms. It does not grant resale or redistribution of the source as a standalone template, nor transfer copyright or exclusive ownership. A buyout or assignment requires a separate written agreement. Third-party dependencies remain subject to their own licenses.
