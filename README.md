# Luxenlo — Beyond Ordinary Living

**Luxenlo** is an international luxury real estate marketplace and multi-tenant property management SaaS platform.

> **Current Stage:** Phase 01 — Project Foundation & Architecture (Active).  
> Business domain modules (authentication, tenant workspaces, property listings, search, Mapbox discovery, dashboards, CRM, messaging, billing, and AI features) are **Planned** for subsequent phases and are not yet implemented.

---

## Core Architecture

Luxenlo is structured as a **pnpm + Turborepo monorepo** implementing a **modular monolith** API alongside an independently deployable background worker:

- `apps/web` (`@luxenlo/web`) — Next.js App Router frontend with strict TypeScript, Tailwind CSS v4, and Luxenlo editorial design tokens
- `apps/api` (`@luxenlo/api`) — NestJS + Fastify v5 backend with URI versioning (`/api/v1`), Pino structured logging, Helmet, strict CORS, Zod validation, and centralized exception handling
- `apps/worker` (`@luxenlo/worker`) — Background worker foundation for future BullMQ asynchronous job processing
- `packages/database` (`@luxenlo/database`) — Drizzle ORM + `postgres` client configured for Neon PostgreSQL and local Docker PostgreSQL
- `packages/types` (`@luxenlo/types`) — Shared domain roles, API envelope contracts, health payloads, and worker definitions
- `packages/validation` (`@luxenlo/validation`) — Shared Zod schemas and fail-fast environment variable parsers
- `packages/ui` (`@luxenlo/ui`) — Shared accessible editorial UI primitives
- `packages/config` (`@luxenlo/config`) — Shared TypeScript, ESLint 9 flat config, and Prettier presets
- `infrastructure/docker` — Local PostgreSQL 16 and Redis 7 Docker Compose services
- `docs` — Complete architecture, security, design, database, testing, and deployment documentation

---

## Quick Start

### Prerequisites

- **Node.js** `>= 24.9.0` (Node 24 LTS; `.nvmrc` pinned to `24.15.0`)
- **pnpm** `>= 9.0.0`
- **Docker** (optional for Phase 01 liveness; required when running local PostgreSQL/Redis)

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Configure Environment Templates (Optional for Phase 01 Liveness)

Copy the `.env.example` files as needed:

```bash
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env.local
cp apps/worker/.env.example apps/worker/.env
```

### 3. Run Quality Checks & Builds

```bash
pnpm format:check
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

### 4. Start Applications

```bash
# Start all dev servers via Turborepo
pnpm dev

# Or start individual apps
pnpm --filter @luxenlo/api dev
pnpm --filter @luxenlo/web dev
pnpm --filter @luxenlo/worker dev
```

Verify the API health endpoint once `@luxenlo/api` is running:

```bash
curl http://localhost:4000/api/v1/health
```

> **Windows PowerShell Note:** If execution policy blocks `.ps1` shims, invoke `pnpm.cmd` instead of `pnpm`.

---

## Documentation Index

- [AGENTS.md](./AGENTS.md) — Persistent engineering guidelines for AI coding agents
- [Project Requirements](./docs/PROJECT_REQUIREMENTS.md)
- [System Architecture](./docs/SYSTEM_ARCHITECTURE.md)
- [Project Structure](./docs/PROJECT_STRUCTURE.md)
- [Database Schema](./docs/DATABASE_SCHEMA.md)
- [API Standards](./docs/API_STANDARDS.md)
- [Environment Setup](./docs/ENVIRONMENT_SETUP.md)
- [Design System](./docs/DESIGN_SYSTEM.md)
- [Security Guidelines](./docs/SECURITY_GUIDELINES.md)
- [Development Phases](./docs/DEVELOPMENT_PHASES.md)
- [Testing Guide](./docs/TESTING_GUIDE.md)
- [Deployment Guide](./docs/DEPLOYMENT_GUIDE.md)
- [Project Status](./docs/PROJECT_STATUS.md)
