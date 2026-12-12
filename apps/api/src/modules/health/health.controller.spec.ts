import type { ApiErrorResponse, ApiSuccessResponse, HealthCheckPayload } from '@luxenlo/types';
import type { NestFastifyApplication } from '@nestjs/platform-fastify';
import { createApp } from '../../bootstrap';

describe('HealthController & Core HTTP Pipeline (v1)', () => {
  let app: NestFastifyApplication | undefined;

  function getApp(): NestFastifyApplication {
    if (!app) {
      throw new Error('Test Fastify application failed to initialize');
    }
    return app;
  }

  beforeAll(async () => {
    app = await createApp({
      NODE_ENV: 'test',
      API_LOG_LEVEL: 'silent',
      CORS_ORIGINS: 'http://localhost:3000,https://luxenlo.example',
      DATABASE_URL: '',
      REDIS_URL: '',
      APP_VERSION: '0.1.0-test',
    });
  });

  afterAll(async () => {
    if (app) {
      await app.close();
      app = undefined;
    }
  });

  it('GET /api/v1/health returns honest liveness status and x-request-id', async () => {
    const response = await getApp().inject({
      method: 'GET',
      url: '/api/v1/health',
      headers: {
        'x-request-id': 'test-req-001',
      },
    });

    expect(response.statusCode).toBe(200);
    expect(response.headers['x-request-id']).toBe('test-req-001');

    const body = response.json<ApiSuccessResponse<HealthCheckPayload>>();
    expect(body.meta.requestId).toBe('test-req-001');
    expect(body.data.status).toBe('ok');
    expect(body.data.service).toBe('luxenlo-api');
    expect(body.data.version).toBe('0.1.0-test');
    expect(body.data.apiVersion).toBe('v1');
    expect(body.data.checks.database.status).toBe('not_configured');
    expect(body.data.checks.redis.status).toBe('not_configured');
  });

  it('GET /api/v1/health/ready returns 503 when DATABASE_URL is not configured', async () => {
    const response = await getApp().inject({
      method: 'GET',
      url: '/api/v1/health/ready',
    });

    expect(response.statusCode).toBe(503);
    const body = response.json<ApiErrorResponse>();
    expect(body.error.code).toBe('DATABASE_NOT_CONFIGURED');
    expect(body.meta.path).toBe('/api/v1/health/ready');
    expect(typeof body.meta.requestId).toBe('string');
  });

  it('returns standardized ApiErrorResponse envelope for unknown routes', async () => {
    const response = await getApp().inject({
      method: 'GET',
      url: '/api/v1/non-existent-route',
    });

    expect(response.statusCode).toBe(404);
    const body = response.json<ApiErrorResponse>();
    expect(body.error.code).toBe('NOT_FOUND');
    expect(body.meta.path).toBe('/api/v1/non-existent-route');
    expect(response.headers['x-request-id']).toBe(body.meta.requestId);
  });

  it('allows configured CORS origins and blocks unconfigured origins', async () => {
    const allowedResponse = await getApp().inject({
      method: 'GET',
      url: '/api/v1/health',
      headers: {
        origin: 'http://localhost:3000',
      },
    });

    expect(allowedResponse.statusCode).toBe(200);
    expect(allowedResponse.headers['access-control-allow-origin']).toBe('http://localhost:3000');

    const blockedResponse = await getApp().inject({
      method: 'GET',
      url: '/api/v1/health',
      headers: {
        origin: 'https://untrusted.example.com',
      },
    });

    expect(blockedResponse.headers['access-control-allow-origin']).toBeUndefined();
  });
});
