# Luxenlo — System Architecture

## 1. Architectural Style

Luxenlo follows a **Modular Monolith + Independently Deployable Background Worker** architecture inside a unified `pnpm` + `Turborepo` monorepo:

- **`apps/web` (Next.js App Router):** Public editorial storefront and role-based web portals.
- **`apps/api` (NestJS + Fastify v5):** Single cohesive backend process organized by domain modules (`HealthModule` in Phase 01; Auth, Tenants, Properties, CRM, Billing, etc. in Phase 02+).
- **`apps/worker` (Node.js Worker Runtime):** Separate process dedicated to asynchronous queues, media transforms, email dispatch, analytics rollups, and audit archival.
- **`packages/*`:** Shared contracts (`@luxenlo/types`), schemas (`@luxenlo/validation`), data access (`@luxenlo/database`), UI (`@luxenlo/ui`), and tooling (`@luxenlo/config`).

### Why Modular Monolith?

1. **Zero distributed-systems tax in early phases:** Strong transactional consistency across tenants, listings, leads, and billing in PostgreSQL.
2. **Clear module boundaries:** Each business capability lives in an isolated NestJS module communicating via typed service interfaces.
3. **Independent worker scaling:** CPU-heavy or IO-heavy jobs (image processing, email, AI enrichment) run outside the API request lifecycle without splitting domain repositories prematurely.

---

## 2. Phase 01 Implemented Runtime Topology

```text
+-----------------------+         HTTP/JSON          +--------------------------------+
|  apps/web             | -------------------------> |  apps/api (NestJS + Fastify)   |
|  Next.js App Router   |   GET /api/v1/health       |  - Helmet + CORS Allowlist     |
|  Port 3000            |                            |  - X-Request-ID + Pino Logger  |
+-----------------------+                            |  - ZodValidationPipe           |
                                                     |  - GlobalExceptionFilter       |
                                                     |  - HealthController (/v1)      |
                                                     +---------------+----------------+
                                                                     |
                                                                     | SELECT 1 (optional in Phase 01)
                                                                     v
+-----------------------+                            +--------------------------------+
|  apps/worker          |                            |  PostgreSQL (Neon / Docker)    |
|  WorkerRuntime        |                            |  via @luxenlo/database         |
|  (Check / Idle Mode)  |                            +--------------------------------+
+-----------------------+
```

---

## 3. Planned Production Architecture (Phase 02+)

The following components are **Planned** and not yet wired in Phase 01:

- **Authentication & Sessions:** Better Auth integration with HTTP-only cookies and backend session verification.
- **Cache & Queues:** Upstash/managed Redis for rate limiting, session/query caching, Socket.IO adapter, and BullMQ job queues consumed by `apps/worker`.
- **Realtime:** Socket.IO gateway for live agent-customer messaging and notifications.
- **Object Storage:** S3-compatible bucket with presigned uploads and CDN delivery for high-resolution architectural photography.
- **Geospatial Discovery:** Mapbox GL integration with bounding-box spatial queries.
- **Payments:** Stripe Checkout, customer portal, and idempotent webhook processing for agency SaaS subscriptions.
- **Transactional Email:** Resend templates dispatched via `apps/worker`.
- **AI Features:** OpenAI API integration for listing copy assistance and semantic concierge search (strictly tenant-scoped and rate-limited).
- **API Docs:** Swagger/OpenAPI specification generated from NestJS + Zod metadata.

---

## 4. Key Architectural Decision Records (Phase 01)

| Decision            | Choice                                        | Rationale                                                                        |
| :------------------ | :-------------------------------------------- | :------------------------------------------------------------------------------- |
| HTTP Adapter        | Fastify v5 via `@nestjs/platform-fastify`     | High throughput, native Pino structured logging, schema-friendly hooks           |
| Validation          | Zod v4 (`@luxenlo/validation`)                | Single source of truth shared across API, Web, Worker, and env parsing           |
| ORM                 | Drizzle ORM (`postgres-js`)                   | Lightweight SQL-first TypeScript safety and smooth Neon PostgreSQL compatibility |
| Font Loading        | Self-hosted `@fontsource`                     | Deterministic offline/sandbox/CI Next.js builds without external font fetches    |
| Package Compilation | Compiled `dist/` outputs for internal TS libs | Reliable consumption across NestJS, Jest (`ts-jest`), Worker, and Next.js        |
