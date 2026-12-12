# Luxenlo Local Infrastructure (Docker Compose)

Provides local **PostgreSQL 16** and **Redis 7** services for development and integration testing.

> **Node.js Runtime Alignment:** Application processes (`@luxenlo/api`, `@luxenlo/web`, `@luxenlo/worker`) and future container images target **Node.js 24 LTS (`>= 24.9.0`)** as specified in `.nvmrc` and root `package.json`.

## Usage

From the repository root:

```bash
pnpm docker:up
```

Check service health:

```bash
docker compose -f infrastructure/docker/docker-compose.yml ps
```

Stop services (preserving volumes):

```bash
pnpm docker:down
```

Stop and remove volumes (destructive local reset):

```bash
docker compose -f infrastructure/docker/docker-compose.yml down -v
```

## Default Local Credentials (Development Only)

- **PostgreSQL:** `postgresql://luxenlo:luxenlo_dev_password@localhost:5432/luxenlo_dev`
- **Redis:** `redis://localhost:6379`

Never use local development credentials in staging or production environments. For cloud PostgreSQL, Luxenlo targets **Neon** with SSL enforced (`?sslmode=require`).
