import { paginationQuerySchema } from '../common';
import { apiEnvSchema, validateEnv, webEnvSchema, workerEnvSchema } from '../env';

describe('Environment validation schemas', () => {
  it('applies safe defaults for API environment when optional variables are omitted', () => {
    const parsed = validateEnv(apiEnvSchema, {}, '@luxenlo/api');

    expect(parsed.NODE_ENV).toBe('development');
    expect(parsed.API_HOST).toBe('0.0.0.0');
    expect(parsed.API_PORT).toBe(4000);
    expect(parsed.API_LOG_LEVEL).toBe('info');
    expect(parsed.CORS_ORIGINS).toEqual(['http://localhost:3000']);
    expect(parsed.DATABASE_URL).toBeUndefined();
    expect(parsed.REDIS_URL).toBeUndefined();
  });

  it('rejects wildcard CORS origins', () => {
    expect(() =>
      validateEnv(
        apiEnvSchema,
        {
          CORS_ORIGINS: '*',
        },
        '@luxenlo/api',
      ),
    ).toThrow(/CORS_ORIGINS/);
  });

  it('rejects out-of-range API_PORT values', () => {
    expect(() =>
      validateEnv(
        apiEnvSchema,
        {
          API_PORT: '70000',
        },
        '@luxenlo/api',
      ),
    ).toThrow(/API_PORT/);
  });

  it('validates web environment defaults and URLs', () => {
    const parsed = validateEnv(
      webEnvSchema,
      {
        NEXT_PUBLIC_API_URL: 'https://api.luxenlo.example',
      },
      '@luxenlo/web',
    );

    expect(parsed.NEXT_PUBLIC_APP_NAME).toBe('Luxenlo');
    expect(parsed.NEXT_PUBLIC_APP_URL).toBe('http://localhost:3000');
    expect(parsed.NEXT_PUBLIC_API_URL).toBe('https://api.luxenlo.example');
  });

  it('validates worker environment settings', () => {
    const parsed = validateEnv(
      workerEnvSchema,
      {
        WORKER_CONCURRENCY: '8',
        WORKER_MODE: 'check',
      },
      '@luxenlo/worker',
    );

    expect(parsed.WORKER_CONCURRENCY).toBe(8);
    expect(parsed.WORKER_MODE).toBe('check');
  });

  it('enforces pagination bounds', () => {
    expect(paginationQuerySchema.parse({})).toEqual({ page: 1, limit: 20 });
    expect(() => paginationQuerySchema.parse({ page: 0 })).toThrow();
    expect(() => paginationQuerySchema.parse({ limit: 101 })).toThrow();
  });
});
