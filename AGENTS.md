# AGENTS.md — Persistent Engineering Instructions for AI Coding Agents

This file defines mandatory engineering rules, architectural boundaries, and verification standards for all AI coding agents working in the **Luxenlo** repository.

---

## 1. Platform Identity & Architectural Boundary

- **Product:** Luxenlo (`Beyond Ordinary Living`) — an international luxury real estate marketplace and multi-tenant property management SaaS platform.
- **Architectural Pattern:** **Modular monolith** (`apps/api`) with an **independently deployable background worker** (`apps/worker`) and a **Next.js App Router frontend** (`apps/web`).
- **Rule:** Do NOT introduce microservices, separate service repositories, or premature distributed abstractions. Keep business domains cleanly modularized inside `apps/api/src/modules/*`.

---

## 2. Multi-Tenancy & Authorization Mandates

1. **Separate Platform vs. Tenant Roles:**
   - Platform roles: `customer`, `super_admin` (plus unauthenticated `guest` requests).
   - Tenant roles: `agent`, `agency_admin` scoped to a specific agency `tenantId`.
2. **Backend-Enforced Authorization:**
   - Never rely on frontend route guards or UI visibility for security.
   - Every tenant-scoped backend endpoint MUST resolve the actor's verified session and membership on the server.
   - **Never trust client-supplied `tenantId`, `agencyId`, or `role` values** without server-side membership and permission verification.
3. **Database Query Scoping:**
   - All tenant-owned records must enforce `tenantId` scoping at the repository/service layer.

---

## 3. Code Quality & TypeScript Standards

- **Strict TypeScript:** `strict: true`, `noUncheckedIndexedAccess: true`, `noImplicitOverride: true`.
- **Zero `any` Policy:** Never use `any` unless interacting with an untyped third-party boundary that cannot be typed cleanly, and never suppress ESLint rules casually.
- **Validation:** Use `@luxenlo/validation` (Zod) for all environment variables, API inputs, and shared contracts.
- **Error Handling:** Never swallow errors silently. Let NestJS `GlobalExceptionFilter` format standardized `ApiErrorResponse` payloads and log unexpected errors via Fastify Pino.
- **No Fake Success Responses:** Health checks, readiness probes, API endpoints, and tests must report real underlying state. Never stub fake `200 OK` responses for unconfigured or failing dependencies.

---

## 4. Security & Secrets Rules

- Never hardcode API keys, database passwords, JWT/session secrets, or production credentials.
- Never commit `.env`, `.env.local`, or credential files. Only `.env.example` templates belong in Git.
- Never allow wildcard `*` CORS origins when `credentials: true`.
- Never execute destructive database operations (`DROP`, `TRUNCATE`, forced resets) outside explicitly documented local development workflows.

---

## 5. Monorepo & Toolchain Conventions

- **Workspace Manager:** `pnpm` workspaces + `Turborepo` (`turbo.json`).
- **Windows Compatibility:** Ensure scripts work in both Windows PowerShell and Git Bash. On Windows systems where PowerShell disables `.ps1` script execution, invoke `pnpm.cmd` / `npm.cmd` / `npx.cmd`.
- **Shared Packages:**
  - `@luxenlo/types` — Pure TypeScript types/constants only (no runtime framework dependencies).
  - `@luxenlo/validation` — Zod schemas & env validators.
  - `@luxenlo/database` — Drizzle ORM schema, migrations, and PostgreSQL client.
  - `@luxenlo/ui` — Shared React UI primitives styled with Luxenlo tokens.
  - `@luxenlo/config` — Shared TS, ESLint, and Prettier configs.
- **Dependency Discipline:** Do not install packages belonging to future phases until the phase implementing those features begins.

---

## 6. Design System Guardrails

- **Colors:** Primary `#14251E`, Accent `#D6BF8B`, Background `#F7F5EF`, Dark `#101512`.
- **Typography:** `Cormorant Garamond` (headings) and `Manrope` (body), self-hosted via `@fontsource/*` for deterministic offline and CI builds.
- **Aesthetic:** Editorial luxury, generous negative space, crisp hairline dividers, accessible contrast, and mandatory `prefers-reduced-motion` support. Avoid generic templates or excessive gradients.

---

## 7. Documentation & Verification Discipline

- Always keep `docs/PROJECT_STATUS.md` accurate. Clearly mark implemented features vs. planned features — never present planned architecture as implemented functionality.
- Before concluding any phase or task, run and report actual results from:
  1. `pnpm format:check`
  2. `pnpm typecheck`
  3. `pnpm lint`
  4. `pnpm test`
  5. `pnpm build`
- Never fabricate test results or claim unexecuted checks passed.
