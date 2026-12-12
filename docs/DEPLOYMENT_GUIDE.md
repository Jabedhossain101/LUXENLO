# Luxenlo — Deployment Guide

> **Note:** Phase 01 defines the deployment topology and runtime health contracts. Production cloud provisioning and release pipelines are **Planned** for Phase 10.

---

## 1. Target Production Topology

| Component      | Recommended Runtime                                                             | Notes                                                                              |
| :------------- | :------------------------------------------------------------------------------ | :--------------------------------------------------------------------------------- |
| `apps/web`     | Vercel or Node.js 24 LTS (`>= 24.9.0`) Container (`next start`)                 | Requires `NEXT_PUBLIC_API_URL` and `NEXT_PUBLIC_APP_URL`                           |
| `apps/api`     | Containerized Node.js 24 LTS (`>= 24.9.0`) / PaaS (`node dist/main.js`)         | Exposes `GET /api/v1/health` (liveness) and `GET /api/v1/health/ready` (readiness) |
| `apps/worker`  | Standalone Worker Node.js 24 LTS (`>= 24.9.0`) Container (`node dist/index.js`) | Scales independently from HTTP API traffic                                         |
| Database       | Neon Serverless PostgreSQL                                                      | SSL required (`?sslmode=require`)                                                  |
| Cache / Queues | Managed Redis (Upstash / Redis Cloud)                                           | Scheduled for BullMQ & rate limiting in Phase 04+                                  |
| Object Storage | S3-compatible bucket (AWS S3 / Cloudflare R2)                                   | Scheduled for property media in Phase 04                                           |

---

## 2. Health & Readiness Probe Configuration

- **Liveness Probe:** `GET /api/v1/health` (returns HTTP `200` when the NestJS + Fastify process is responsive).
- **Readiness Probe:** `GET /api/v1/health/ready` (executes PostgreSQL `SELECT 1`; returns HTTP `200` only when PostgreSQL is configured and reachable, otherwise HTTP `503`).

---

## 3. Build & Startup Commands

```bash
pnpm install --frozen-lockfile
pnpm build
```

Production process entrypoints after `pnpm build`:

- API: `node apps/api/dist/main.js`
- Worker: `node apps/worker/dist/index.js`
- Web: `pnpm --filter @luxenlo/web start`

---

## 4. Database Migration Workflow (Phase 02+)

1. Generate SQL migrations from Drizzle schema changes: `pnpm db:generate`
2. Apply migrations before rolling out new API/Worker versions: `pnpm db:migrate`
3. Never run destructive schema drops automatically in production startup scripts.
