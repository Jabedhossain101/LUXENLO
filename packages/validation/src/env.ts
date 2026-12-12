import { z } from 'zod';

export const nodeEnvSchema = z.enum(['development', 'test', 'production']);

export const logLevelSchema = z.enum([
  'fatal',
  'error',
  'warn',
  'info',
  'debug',
  'trace',
  'silent',
]);

const optionalTrimmedString = z
  .string()
  .optional()
  .transform((value) => {
    if (value === undefined) {
      return undefined;
    }
    const trimmed = value.trim();
    return trimmed.length > 0 ? trimmed : undefined;
  });

const optionalBooleanFromEnv = z
  .enum(['true', 'false', '1', '0', ''])
  .optional()
  .transform((value) => {
    if (value === undefined || value === '') {
      return undefined;
    }
    return value === 'true' || value === '1';
  });

function isValidUrlWithProtocols(raw: string, allowedProtocols: readonly string[]): boolean {
  try {
    const parsed = new URL(raw);
    return allowedProtocols.includes(parsed.protocol);
  } catch {
    return false;
  }
}

const optionalPostgresUrlSchema = optionalTrimmedString.refine(
  (value) => value === undefined || isValidUrlWithProtocols(value, ['postgres:', 'postgresql:']),
  {
    error: 'Must be a valid postgres:// or postgresql:// connection URL',
  },
);

const requiredPostgresUrlSchema = z
  .string()
  .trim()
  .min(1, { error: 'DATABASE_URL is required' })
  .refine((value) => isValidUrlWithProtocols(value, ['postgres:', 'postgresql:']), {
    error: 'Must be a valid postgres:// or postgresql:// connection URL',
  });

const optionalRedisUrlSchema = optionalTrimmedString.refine(
  (value) => value === undefined || isValidUrlWithProtocols(value, ['redis:', 'rediss:']),
  {
    error: 'Must be a valid redis:// or rediss:// connection URL',
  },
);

const httpUrlSchema = z
  .string()
  .trim()
  .refine((value) => isValidUrlWithProtocols(value, ['http:', 'https:']), {
    error: 'Must be a valid http:// or https:// URL',
  });

const corsOriginsSchema = z
  .string()
  .default('http://localhost:3000')
  .transform((raw) =>
    raw
      .split(',')
      .map((origin) => origin.trim())
      .filter((origin) => origin.length > 0),
  )
  .refine((origins) => origins.length > 0, {
    error: 'CORS_ORIGINS must contain at least one valid origin',
  })
  .refine((origins) => !origins.includes('*'), {
    error: 'Wildcard "*" is not permitted in CORS_ORIGINS when credentials are enabled',
  })
  .refine(
    (origins) => origins.every((origin) => isValidUrlWithProtocols(origin, ['http:', 'https:'])),
    {
      error: 'Every entry in CORS_ORIGINS must be a valid http:// or https:// origin',
    },
  );

export const apiEnvSchema = z.object({
  NODE_ENV: nodeEnvSchema.default('development'),
  API_HOST: z.string().trim().min(1).default('0.0.0.0'),
  API_PORT: z.coerce.number().int().min(1).max(65535).default(4000),
  API_LOG_LEVEL: logLevelSchema.default('info'),
  CORS_ORIGINS: corsOriginsSchema,
  DATABASE_URL: optionalPostgresUrlSchema,
  DATABASE_SSL: optionalBooleanFromEnv,
  REDIS_URL: optionalRedisUrlSchema,
  APP_VERSION: z.string().trim().min(1).default('0.1.0'),
});

export const webEnvSchema = z.object({
  NODE_ENV: nodeEnvSchema.default('development'),
  NEXT_PUBLIC_APP_NAME: z.string().trim().min(1).default('Luxenlo'),
  NEXT_PUBLIC_APP_URL: httpUrlSchema.default('http://localhost:3000'),
  NEXT_PUBLIC_API_URL: httpUrlSchema.default('http://localhost:4000'),
});

export const workerEnvSchema = z.object({
  NODE_ENV: nodeEnvSchema.default('development'),
  WORKER_LOG_LEVEL: logLevelSchema.default('info'),
  WORKER_CONCURRENCY: z.coerce.number().int().min(1).max(50).default(5),
  WORKER_MODE: z.enum(['run', 'check']).default('run'),
  REDIS_URL: optionalRedisUrlSchema,
  DATABASE_URL: optionalPostgresUrlSchema,
});

export const databaseEnvSchema = z.object({
  DATABASE_URL: requiredPostgresUrlSchema,
  DATABASE_SSL: optionalBooleanFromEnv.transform((value) => value ?? false),
  DATABASE_POOL_MAX: z.coerce.number().int().min(1).max(50).default(10),
});

export type ApiEnv = z.infer<typeof apiEnvSchema>;
export type WebEnv = z.infer<typeof webEnvSchema>;
export type WorkerEnv = z.infer<typeof workerEnvSchema>;
export type DatabaseEnv = z.infer<typeof databaseEnvSchema>;

/**
 * Parses and validates environment variables against a Zod schema.
 * Error output lists variable paths and validation messages without exposing raw secret values.
 */
export function validateEnv<T extends z.ZodType>(
  schema: T,
  rawEnv: Record<string, string | undefined>,
  contextName: string,
): z.infer<T> {
  const result = schema.safeParse(rawEnv);

  if (!result.success) {
    const formattedIssues = result.error.issues
      .map((issue) => {
        const path = issue.path.length > 0 ? issue.path.join('.') : 'root';
        return `  - ${path}: ${issue.message}`;
      })
      .join('\n');

    throw new Error(`[${contextName}] Invalid environment configuration:\n${formattedIssues}`);
  }

  return result.data;
}
