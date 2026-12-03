# CreatorHub Portfolio

CreatorHub is a portfolio storefront with separate Vite and native Next.js frontends, an Express/MongoDB API, and a buyer guide. Vite uses display-only browser-local portal data; Next.js connects its portal workflows to the backend API.

## Project layout

- `vite/` — Vite storefront, client auth, dashboards, and local-storage adapter
- `nextjs/` — native Next.js App Router with API-backed portal workflows
- `backend/` — standalone Express API, MongoDB state store, client/admin authorization, and tests
- `docs/` — buyer guide source, generated PDF, Cardzip logo, and approved signature assets

## Start a frontend

Choose either frontend and run:

```powershell
npm install
npm run dev
```

Vite defaults to `http://localhost:5173` and uses display-only sample data when its browser-local demo has no records. Next.js defaults to `http://localhost:3000`; copy `nextjs/.env.example` to `nextjs/.env.local`, configure `NEXT_PUBLIC_PORTFOLIO_API_URL`, and run the backend from `backend/`. Next.js account and request data is stored by the API/MongoDB; only its bearer token is kept in browser localStorage. The backend seeds the administrator from `ADMIN_EMAIL` and `ADMIN_PASSWORD`; `/admin/setup` explains this setup. Review submissions do not schedule appointments, take payment, or collect card details.

## Buyer guide and checks

The signed, branded nine-page guide is available at `docs/CREATORHUB-PORTFOLIO-BUYER-GUIDE.pdf` and from both frontends at `/docs/buyer-guide.pdf`.

```powershell
Set-Location backend; npm test
Set-Location ..\vite; npm run lint; npm run build
Set-Location ..\nextjs; npm run typecheck; npm run build
```
