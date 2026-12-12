# Luxenlo — Project Requirements

## 1. Product Vision

**Luxenlo** (_Beyond Ordinary Living_) is an international luxury real estate marketplace and multi-tenant property management SaaS platform. It connects discerning global buyers and renters with curated architectural residences while equipping luxury real estate agencies with a modern operational workspace.

- **Language:** English (international currency, measurement, and timezone readiness in future phases)
- **Target Audience:** International buyers, renters, luxury real estate agents, agency administrators, and platform operators
- **Current Phase Scope:** Phase 01 establishes only the monorepo, runtime skeletons, validation, health diagnostics, database client foundation, CI/CD, and documentation.

---

## 2. User Roles & Tenancy Model

| Role             | Scope                    | Status              | Responsibilities                                                                        |
| :--------------- | :----------------------- | :------------------ | :-------------------------------------------------------------------------------------- |
| **Guest**        | Public                   | Foundation Ready    | Browse public showcase, search/view published luxury properties (Phase 03+)             |
| **Customer**     | Platform (`customer`)    | Planned (Phase 02+) | Save favorites, compare properties, book viewings, message agents, manage profile       |
| **Agent**        | Tenant (`agent`)         | Planned (Phase 02+) | Manage assigned listings, handle leads, conduct viewing schedules, respond to inquiries |
| **Agency Admin** | Tenant (`agency_admin`)  | Planned (Phase 02+) | Manage agency workspace, invite agents, oversee listings/CRM, manage SaaS billing       |
| **Super Admin**  | Platform (`super_admin`) | Planned (Phase 02+) | Approve/suspend agencies, oversee platform analytics, inspect audit logs, manage plans  |

Platform-level roles (`customer`, `super_admin`) and tenant-level roles (`agent`, `agency_admin`) are modeled as distinct concepts to support users belonging to an agency workspace without conflating tenant authority with global platform administration.

---

## 3. Planned Business Modules Roadmap

| #   | Module                                         | Status                                      | Target Phase        |
| :-- | :--------------------------------------------- | :------------------------------------------ | :------------------ |
| 1   | Public luxury real estate website              | Foundation Page Only (Full Catalog Planned) | Phase 01 / Phase 03 |
| 2   | Authentication and authorization (Better Auth) | Planned                                     | Phase 02            |
| 3   | Multi-tenant agency workspaces                 | Planned                                     | Phase 02            |
| 4   | Property management                            | Planned                                     | Phase 04            |
| 5   | Advanced property search and filtering         | Planned                                     | Phase 03 / Phase 04 |
| 6   | Map-based property discovery (Mapbox)          | Planned                                     | Phase 03            |
| 7   | Customer dashboard                             | Planned                                     | Phase 05            |
| 8   | Agent dashboard                                | Planned                                     | Phase 05            |
| 9   | Agency dashboard                               | Planned                                     | Phase 05            |
| 10  | Property favorites and comparison              | Planned                                     | Phase 05            |
| 11  | Property viewing appointments                  | Planned                                     | Phase 06            |
| 12  | CRM and lead management                        | Planned                                     | Phase 06            |
| 13  | Real-time messaging (Socket.IO)                | Planned                                     | Phase 07            |
| 14  | Notifications (Resend + BullMQ)                | Planned                                     | Phase 06 / Phase 07 |
| 15  | Subscription and billing (Stripe)              | Planned                                     | Phase 08            |
| 16  | AI-powered property features (OpenAI API)      | Planned                                     | Phase 08            |
| 17  | Analytics and reporting                        | Planned                                     | Phase 08            |
| 18  | Super admin dashboard                          | Planned                                     | Phase 09            |
| 19  | Audit logging                                  | Planned                                     | Phase 09            |

---

## 4. Non-Functional Requirements

- **Security:** Backend-enforced RBAC + tenant isolation, strict CORS, Helmet headers, Zod input validation, zero leaked secrets or stack traces.
- **Performance:** Fastify HTTP layer, Next.js App Router SSR/RSC, self-hosted fonts, Redis caching and BullMQ async offloading (planned).
- **Reliability:** Bounded DB health checks, readiness probes (`/api/v1/health/ready`), graceful shutdown hooks, deterministic CI verification.
- **Accessibility & UX:** WCAG AA contrast ratios, keyboard navigation, semantic landmarks, and `prefers-reduced-motion` compliance.
- **Portability:** Windows (PowerShell / Git Bash) and Linux/macOS compatible developer workflows.
