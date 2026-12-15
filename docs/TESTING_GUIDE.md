# Luxenlo — Testing Guide

## 1. Testing Strategy

Luxenlo enforces automated verification across every workspace before code can be merged:

1. **Static Analysis & Type Safety:** `pnpm format:check`, `pnpm typecheck`, `pnpm lint`
2. **Unit Tests (Implemented in Phase 01):**
   - `@luxenlo/validation`: Zod environment validation and pagination schema bounds (`Jest` + `ts-jest`)
   - `@luxenlo/api`: `ZodValidationPipe` unit tests (`Jest` + `ts-jest`)
   - `@luxenlo/worker`: `WorkerRuntime` startup/check mode and queue registry tests (`Jest` + `ts-jest`)
3. **API HTTP Integration Tests (Implemented in Phase 01):**

- `@luxenlo/api`: `createApp()` + Fastify `app.inject()` verifying `/api/v1/health`, `/api/v1/health/ready` (`503` when DB unconfigured), `404` `ApiErrorResponse` envelope, `x-request-id` propagation, and CORS origin enforcement. Runs on **Node.js `>= 24.9.0`** with `node --experimental-vm-modules` and `ts-jest` (`useESM: true`) so Jest 30 natively evaluates ESM dependencies (`@nestjs/*` 12 and `path-to-regexp` 9 required by `@fastify/middie`).

4. **End-to-End Browser Tests (Planned for Phase 03+):**
   - Playwright suite for critical buyer, agent, and agency admin user journeys.

---

## 2. Running Tests

Run all workspace tests via Turborepo:

```bash
pnpm test
```

Run tests for a single package:

```bash
pnpm --filter @luxenlo/api test
pnpm --filter @luxenlo/validation test
pnpm --filter @luxenlo/worker test
```

---

## 3. Testing Rules

- **No Fake Production Success:** Integration tests must never alter production behavior to return synthetic `200 OK` health checks.
- **No Unbounded Mocks:** Prefer Fastify `app.inject()` with real NestJS DI, pipes, filters, and interceptors over superficial controller unit mocks.
- **Report Honest Results:** Only report tests as passing after executing them against the final edited code.

### Phase 02.2 Playwright E2E Coverage (`apps/web/e2e/public-experience.spec.ts`)

- Verifies zero console/page errors, CTA sizing, and loaded imagery on `/`.
- Verifies interactive `BY DAY` / `BY NIGHT` ambiance switching (`data-ambiance`) and hero slide navigation/pause without reload.
- Verifies transparent homepage navbar (`rgba(0, 0, 0, 0)`, `backdrop-filter: none`), solid Midnight Navy (`rgb(16, 24, 32)`) transition on scroll, return-to-top transparency, and Escape-dismissible mobile menu.
- Verifies URL-driven property search filtering, property detail navigation, shortlist toggle, and full-screen gallery lightbox.
- Verifies zero horizontal overflow across all 9 responsive breakpoints (`320`, `360`, `375`, `390`, `430`, `768`, `1024`, `1440`, `1920`) under `prefers-reduced-motion: reduce`.
