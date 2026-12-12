# Luxenlo — Database Schema & Data Strategy

## 1. Technology Choice

- **Database Engine:** PostgreSQL 16 (Neon serverless PostgreSQL for cloud environments; Docker `postgres:16-alpine` for local development)
- **ORM & Migrations:** Drizzle ORM (`drizzle-orm`) + `postgres` (`postgres-js`) + `drizzle-kit`
- **Package Location:** `packages/database` (`@luxenlo/database`)

---

## 2. Implemented in Phase 01

Phase 01 establishes the database package foundation without creating business domain tables prematurely:

- `packages/database/src/schema/enums.ts`:
  - `platform_role` PostgreSQL enum (`customer`, `super_admin`)
  - `tenant_role` PostgreSQL enum (`agent`, `agency_admin`)
  - `tenant_status` PostgreSQL enum (`pending`, `active`, `suspended`)
- `packages/database/src/schema/helpers.ts`:
  - `uuidPrimaryKey()` helper (`uuid('id').defaultRandom().primaryKey()`)
  - `timestamps` helper (`created_at`, `updated_at` in UTC with timezone)
- `packages/database/src/client.ts`:
  - `createDatabaseClient()` with automatic SSL enforcement when `DATABASE_SSL=true` or when connecting to Neon (`neon.tech` / `sslmode=require`)
  - `checkDatabaseConnection()` running a bounded `SELECT 1` probe with latency measurement
- `packages/database/drizzle.config.ts`:
  - Configured for PostgreSQL dialect outputting SQL migrations to `packages/database/drizzle`

---

## 3. Multi-Tenant Data Conventions (Mandatory for Phase 02+)

1. Every tenant-owned entity (`properties`, `leads`, `viewings`, `messages`, `subscriptions`, `agency_invites`) MUST contain a non-nullable `tenant_id` foreign key referencing `tenants.id`.
2. Composite indexes MUST lead with `tenant_id` (e.g., `(tenant_id, status, created_at)`) to support efficient tenant-scoped queries.
3. All timestamps MUST be stored as `TIMESTAMPTZ` in UTC.
4. Soft-deletion (`deleted_at`) or archival status flags should be used for listings, agencies, and audit-sensitive entities instead of hard deletes.

---

## 4. Planned Schema Roadmap (Phase 02+ — Not Yet Implemented)

| Domain           | Planned Tables                                                                | Target Phase        |
| :--------------- | :---------------------------------------------------------------------------- | :------------------ |
| Identity & Auth  | `users`, `sessions`, `accounts`, `verifications`                              | Phase 02            |
| Multi-Tenancy    | `tenants` (agencies), `tenant_memberships`, `tenant_invitations`              | Phase 02            |
| Property Catalog | `properties`, `property_media`, `property_amenities`, `property_translations` | Phase 04            |
| Buyer Engagement | `favorites`, `viewing_appointments`                                           | Phase 05 / Phase 06 |
| CRM & Messaging  | `leads`, `lead_notes`, `conversations`, `messages`, `notifications`           | Phase 06 / Phase 07 |
| Billing & AI     | `subscription_plans`, `subscriptions`, `webhook_events`, `ai_usage_logs`      | Phase 08            |
| Governance       | `audit_logs` (append-only)                                                    | Phase 09            |
