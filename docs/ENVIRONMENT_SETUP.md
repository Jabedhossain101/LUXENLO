# Luxenlo — Environment Setup

## 1. Prerequisites

| Tool                    | Minimum Version      | Notes                                                                                                                                 |
| :---------------------- | :------------------- | :------------------------------------------------------------------------------------------------------------------------------------ |
| Node.js                 | `>= 24.9.0`          | Node 24 LTS (`.nvmrc`: `24.15.0`); required for Jest 30 native `require(esm)` with NestJS 12 / `@fastify/middie` / `path-to-regexp` 9 |
| pnpm                    | `>= 9.0.0`           | Verified with `12.29.0`                                                                                                               |
| Git                     | `>= 2.40`            | Configure LF line endings on Windows (`core.autocrlf=input`)                                                                          |
| Docker Desktop / Engine | Optional in Phase 01 | Required for running local PostgreSQL 16 & Redis 7 containers                                                                         |

### Windows Compatibility Notes

- **Windows PowerShell:** If execution policy blocks `.ps1` shims (`pnpm.ps1`, `npm.ps1`), run `pnpm.cmd`, `npm.cmd`, and `npx.cmd`.
- **Git Bash:** Standard `pnpm`, `npm`, and `docker compose` commands work directly.

---

## 2. Installation

```bash
pnpm install
```

---

## 3. Environment Variables Reference

All `.env.example` files contain safe placeholders only. Never commit `.env` or `.env.local` files.

### `apps/api/.env.example`

| Variable        | Required            | Default                 | Description                                                               |
| :-------------- | :------------------ | :---------------------- | :------------------------------------------------------------------------ |
| `NODE_ENV`      | No                  | `development`           | `development` \| `test` \| `production`                                   |
| `API_HOST`      | No                  | `0.0.0.0`               | Network interface bind address                                            |
| `API_PORT`      | No                  | `4000`                  | HTTP listen port (`1`–`65535`)                                            |
| `API_LOG_LEVEL` | No                  | `info`                  | Pino level (`fatal`, `error`, `warn`, `info`, `debug`, `trace`, `silent`) |
| `APP_VERSION`   | No                  | `0.1.0`                 | Service version reported in `/api/v1/health`                              |
| `CORS_ORIGINS`  | No                  | `http://localhost:3000` | Comma-separated allowed HTTP/HTTPS origins (wildcard `*` forbidden)       |
| `DATABASE_URL`  | Optional (Phase 01) | —                       | PostgreSQL URL (`postgres://` or `postgresql://`)                         |
| `DATABASE_SSL`  | No                  | Auto (`neon.tech`)      | `true` \| `false`                                                         |
| `REDIS_URL`     | Optional (Phase 01) | —                       | Redis URL (`redis://` or `rediss://`)                                     |

### `apps/web/.env.example`

| Variable               | Required | Default                 | Description                   |
| :--------------------- | :------- | :---------------------- | :---------------------------- |
| `NEXT_PUBLIC_APP_NAME` | No       | `Luxenlo`               | Brand display name            |
| `NEXT_PUBLIC_APP_URL`  | No       | `http://localhost:3000` | Canonical web application URL |
| `NEXT_PUBLIC_API_URL`  | No       | `http://localhost:4000` | Base URL for `@luxenlo/api`   |

### `apps/worker/.env.example`

| Variable             | Required            | Default       | Description                                          |
| :------------------- | :------------------ | :------------ | :--------------------------------------------------- |
| `NODE_ENV`           | No                  | `development` | Runtime environment                                  |
| `WORKER_LOG_LEVEL`   | No                  | `info`        | Pino logger level                                    |
| `WORKER_CONCURRENCY` | No                  | `5`           | Planned BullMQ concurrency (`1`–`50`)                |
| `WORKER_MODE`        | No                  | `run`         | `run` (active) \| `check` (validate config and exit) |
| `REDIS_URL`          | Optional (Phase 01) | —             | Redis connection URL for future queues               |
| `DATABASE_URL`       | Optional (Phase 01) | —             | PostgreSQL connection URL                            |

### `packages/database/.env.example`

| Variable            | Required           | Default | Description                             |
| :------------------ | :----------------- | :------ | :-------------------------------------- |
| `DATABASE_URL`      | Yes for migrations | —       | Target PostgreSQL URL for `drizzle-kit` |
| `DATABASE_SSL`      | No                 | `false` | Enforce SSL connection                  |
| `DATABASE_POOL_MAX` | No                 | `10`    | Max connection pool size (`1`–`50`)     |

---

## 4. Local Database & Redis via Docker Compose

```bash
pnpm docker:up
```

Verify containers are healthy:

```bash
docker compose -f infrastructure/docker/docker-compose.yml ps
```

To use Neon instead of local Docker PostgreSQL, set `DATABASE_URL` to your Neon pooled or direct connection string with `?sslmode=require`.
