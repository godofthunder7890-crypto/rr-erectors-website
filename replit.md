# M/S R.R. ERECTORS Website

A production-ready multi-page industrial website with a secure admin panel for M/S R.R. ERECTORS — India's 40+ year heavy erection, dismantling and commissioning specialists.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm --filter @workspace/rr-erectors run dev` — run the frontend (port 22227)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string
- Optional env: `ADMIN_USER` (default: `admin`), `ADMIN_PASS` (default: `rrerectors786`)

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite, TailwindCSS, Wouter, Framer Motion
- API: Express 5 with JWT cookie auth (jsonwebtoken)
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (zod/v4), drizzle-zod
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `lib/api-spec/openapi.yaml` — API contract (source of truth)
- `lib/db/src/schema/` — DB tables: services, gallery_items, inquiries
- `artifacts/api-server/src/routes/` — backend route handlers
- `artifacts/rr-erectors/src/` — React frontend (public site + admin)

## Architecture decisions

- JWT stored in HTTP-only cookie for admin auth — no localStorage tokens
- Admin credentials set via `ADMIN_USER` / `ADMIN_PASS` env vars (default values set for dev)
- `SESSION_SECRET` env var used as JWT signing secret
- Gallery images use external URLs (no file upload server needed)
- All DB timestamps serialized to ISO strings before sending to client

## Product

- **Public website**: Home (hero, stats, services, clients, lead form), About, Services, Gallery (filterable), Contact
- **Admin panel** at `/admin`: Login, Dashboard (stats), Services CRUD, Gallery Manager, Inquiries/Leads management
- Floating WhatsApp button on all public pages linked to +919634119193

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- After any schema change in `lib/db/src/schema/`, run `pnpm run typecheck:libs` BEFORE running api-server typecheck, or the new exports won't be visible
- After any OpenAPI spec change, run `pnpm --filter @workspace/api-spec run codegen` before building
- JWT cookie is `sameSite: lax` — works on same origin; if cross-domain, update to `none + secure`
- The `requireAdmin` middleware is imported from `artifacts/api-server/src/routes/admin.ts`

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
