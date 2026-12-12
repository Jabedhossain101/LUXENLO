# Luxenlo — Project Structure

## Monorepo Layout

```text
luxenlo/
├── .github/
│   └── workflows/
│       └── ci.yml                       # GitHub Actions CI pipeline
├── apps/
│   ├── api/                             # NestJS + Fastify v5 backend (@luxenlo/api)
│   │   ├── src/
│   │   │   ├── common/                  # Pipes, filters, interceptors, constants
│   │   │   ├── config/                  # API environment loader
│   │   │   ├── modules/
│   │   │   │   └── health/              # Liveness & readiness endpoints (/api/v1/health)
│   │   │   ├── app.module.ts
│   │   │   ├── bootstrap.ts             # Fastify, Helmet, CORS, versioning setup
│   │   │   └── main.ts
│   │   ├── .env.example
│   │   ├── eslint.config.mjs
│   │   ├── jest.config.cjs
│   │   ├── package.json
│   │   ├── tsconfig.build.json
│   │   └── tsconfig.json
│   ├── web/                             # Next.js App Router frontend (@luxenlo/web)
│   │   ├── src/
│   │   │   ├── app/                     # App Router layout, global styles, Phase 01 page
│   │   │   ├── components/              # Client health probe component
│   │   │   └── lib/                     # Validated web env helper
│   │   ├── .env.example
│   │   ├── eslint.config.mjs
│   │   ├── next.config.ts
│   │   ├── package.json
│   │   ├── postcss.config.mjs
│   │   └── tsconfig.json
│   └── worker/                          # Background worker foundation (@luxenlo/worker)
│       ├── src/
│       │   ├── __tests__/               # Worker runtime unit tests
│       │   ├── config.ts
│       │   ├── index.ts
│       │   ├── logger.ts
│       │   ├── queue-registry.ts        # Planned BullMQ queue catalog
│       │   └── runtime.ts
│       ├── .env.example
│       ├── eslint.config.mjs
│       ├── jest.config.cjs
│       ├── package.json
│       ├── tsconfig.build.json
│       └── tsconfig.json
├── docs/                                # Architecture, security, schema, and operations docs
├── infrastructure/
│   └── docker/
│       ├── docker-compose.yml           # Local PostgreSQL 16 & Redis 7
│       └── README.md
├── packages/
│   ├── config/                          # Shared TS, ESLint 9, Prettier (@luxenlo/config)
│   ├── database/                        # Drizzle ORM & PostgreSQL client (@luxenlo/database)
│   ├── types/                           # Shared TypeScript contracts (@luxenlo/types)
│   ├── ui/                              # Shared React UI components (@luxenlo/ui)
│   └── validation/                      # Shared Zod schemas & env validators (@luxenlo/validation)
├── .editorconfig
├── .env.example
├── .gitignore
├── .prettierignore
├── AGENTS.md
├── package.json
├── pnpm-workspace.yaml
├── prettier.config.mjs
├── README.md
└── turbo.json
```

---

## Workspace Dependency Graph

```text
@luxenlo/config  (dev/tooling across all workspaces)
       ^
@luxenlo/types
       ^
@luxenlo/validation
       ^
@luxenlo/database
       ^
apps/api   &   apps/worker

@luxenlo/ui  -->  apps/web  (+ @luxenlo/types, @luxenlo/validation)
```

---

## Turborepo Task Graph (`turbo.json`)

- `build`: `dependsOn: ["^build"]` — compiles shared packages before building `apps/api`, `apps/worker`, and `apps/web`.
- `typecheck`: `dependsOn: ["^build"]` — ensures emitted `.d.ts` files exist before downstream apps run `tsc --noEmit`.
- `lint`: `dependsOn: ["^build"]` — runs ESLint 9 across every package and app.
- `test`: `dependsOn: ["^build"]` — runs Jest test suites in `@luxenlo/validation`, `@luxenlo/api`, and `@luxenlo/worker`.
- `dev`: persistent non-cached parallel dev tasks.
