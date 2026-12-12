# Luxenlo — Security Guidelines

## 1. Core Security Principles

1. **Zero Trust in Client Inputs:** Every incoming HTTP payload, query parameter, header, and environment variable is validated with Zod (`@luxenlo/validation`).
2. **Backend-Enforced Multi-Tenant Isolation:** Frontend route checks are UX conveniences only. Every protected API endpoint MUST verify the authenticated user, platform role, and tenant membership on the server. Never trust client-supplied `tenantId` or `role` fields.
3. **Fail-Fast Configuration:** Invalid or missing required environment configuration terminates process startup immediately without leaking secret values in error messages.

---

## 2. Implemented Phase 01 Controls

- **HTTP Security Headers:** `@fastify/helmet` registered globally in `apps/api/src/bootstrap.ts`.
- **Strict CORS Policy:** `@fastify/cors` validates origins against an explicit allowlist (`CORS_ORIGINS`). Wildcard `*` is rejected by `apiEnvSchema` when `credentials: true` is active.
- **Standardized Safe Error Handling:** `GlobalExceptionFilter` strips stack traces and internal database details from client responses on unexpected `500` errors while logging structured error details via Fastify Pino.
- **Header Sanitization:** `x-request-id` accepts only safe alphanumeric/dot/underscore/hyphen strings up to 128 characters; otherwise a fresh UUID v4 is generated.
- **No Powered-By Fingerprinting:** `poweredByHeader: false` enabled in `apps/web/next.config.ts`.
- **Secret Hygiene:** `.gitignore` blocks `.env`, `.env.local`, and `.env.*.local` while preserving `.env.example` templates.

---

## 3. Role Separation Architecture

- **Platform Roles (`PlatformRole`):** `'customer' | 'super_admin'`
- **Tenant Roles (`TenantRole`):** `'agent' | 'agency_admin'`

`super_admin` is a platform-wide operator role; `agency_admin` and `agent` are strictly bound to a specific `tenantId` membership record.

---

## 4. Planned Security Controls (Phase 02+)

- **Authentication:** Better Auth session cookies (`HttpOnly`, `Secure`, `SameSite=Lax`), CSRF protection, password hashing, and email verification.
- **Rate Limiting:** Redis-backed rate limiting per IP, user, and tenant on auth, search, and AI endpoints.
- **Webhook Verification:** Cryptographic signature verification for Stripe webhooks and idempotency storage.
- **Object Storage Security:** Time-limited presigned S3 upload URLs with MIME type and file-size enforcement.
- **Audit Trail:** Append-only `audit_logs` recording sensitive tenant, role, billing, and moderation actions.
