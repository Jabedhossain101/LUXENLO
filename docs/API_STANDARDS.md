# Luxenlo — API Standards

## 1. Base URL & Versioning

- **Global Prefix:** `/api`
- **Versioning Strategy:** URI-based versioning (`VersioningType.URI`), defaulting to `v1`.
- **Example Endpoint:** `GET /api/v1/health`

Breaking contract changes in future releases will introduce `/api/v2/...` while maintaining `/api/v1/...` compatibility during deprecation windows.

---

## 2. Request Correlation (`x-request-id`)

- Every incoming request is assigned a correlation ID (`FastifyAdapter` `genReqId`).
- If the client sends a valid `x-request-id` header (`^[a-zA-Z0-9._-]{1,128}$`), it is preserved; otherwise a UUID v4 is generated.
- An `onSend` hook attaches `x-request-id` to every response (including errors), and Pino includes `reqId` in structured logs.

---

## 3. Standard Response Envelopes

### Success Envelope (`ApiSuccessResponse<T>`)

Implemented via `ResponseEnvelopeInterceptor`:

```json
{
  "data": {
    "status": "ok",
    "service": "luxenlo-api",
    "version": "0.1.0",
    "apiVersion": "v1"
  },
  "meta": {
    "requestId": "test-req-001",
    "timestamp": "2026-12-12T15:30:00.000Z"
  }
}
```

### Error Envelope (`ApiErrorResponse`)

Implemented via `GlobalExceptionFilter`:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Request validation failed",
    "details": [
      {
        "field": "email",
        "message": "Invalid email address",
        "code": "invalid_format"
      }
    ]
  },
  "meta": {
    "requestId": "c8b2f8d4-...",
    "timestamp": "2026-12-12T15:30:00.000Z",
    "path": "/api/v1/example"
  }
}
```

Unexpected `500` errors return a generic message (`"An unexpected error occurred"`) to clients while logging full error diagnostics server-side.

---

## 4. Input Validation

- All request bodies, query parameters, and route parameters MUST be validated using `ZodValidationPipe` backed by schemas from `@luxenlo/validation`.
- Unvalidated raw payloads must never reach domain services.

---

## 5. Health & Readiness Endpoints (Implemented in Phase 01)

| Endpoint                   | Purpose                           | Behavior                                                                                                                                                                                   |
| :------------------------- | :-------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GET /api/v1/health`       | Liveness & dependency diagnostics | Returns `200` with `database: 'up' \| 'down' \| 'not_configured'` and `redis: 'configured' \| 'not_configured'`. Marks top-level `status: 'degraded'` if DB is configured and unreachable. |
| `GET /api/v1/health/ready` | Traffic readiness probe           | Executes `SELECT 1` against PostgreSQL. Returns `200` only if `DATABASE_URL` is configured and reachable; otherwise returns `503 Service Unavailable`.                                     |

---

## 6. Planned API Capabilities (Phase 02+)

- **Swagger / OpenAPI:** Interactive API documentation at `/api/docs` (non-production or protected) scheduled once business routes are introduced.
- **Pagination:** Standard `page` and `limit` query parameters (`paginationQuerySchema`) returning `PaginatedResponse<T>`.
- **Rate Limiting:** Redis-backed sliding-window throttling via `@fastify/rate-limit`.
