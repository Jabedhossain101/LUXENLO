import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { apiEnvSchema, type ApiEnv, validateEnv } from '@luxenlo/validation';

export const API_ENV = Symbol('API_ENV');

function loadLocalEnvFile(): void {
  if (process.env.NODE_ENV === 'test') {
    return;
  }

  const candidatePaths = [resolve(process.cwd(), '.env'), resolve(process.cwd(), 'apps/api/.env')];
  for (const envPath of candidatePaths) {
    if (existsSync(envPath) && typeof process.loadEnvFile === 'function') {
      process.loadEnvFile(envPath);
      break;
    }
  }
}

export function loadApiEnv(overrides?: Record<string, string | undefined>): ApiEnv {
  if (!overrides) {
    loadLocalEnvFile();
  }

  const mergedEnv: Record<string, string | undefined> = {
    ...process.env,
    ...overrides,
  };

  return validateEnv(apiEnvSchema, mergedEnv, '@luxenlo/api');
}
