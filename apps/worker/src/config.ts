import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { validateEnv, workerEnvSchema, type WorkerEnv } from '@luxenlo/validation';

function loadLocalEnvFile(): void {
  if (process.env.NODE_ENV === 'test') {
    return;
  }

  const candidatePaths = [
    resolve(process.cwd(), '.env'),
    resolve(process.cwd(), 'apps/worker/.env'),
  ];
  for (const envPath of candidatePaths) {
    if (existsSync(envPath) && typeof process.loadEnvFile === 'function') {
      process.loadEnvFile(envPath);
      break;
    }
  }
}

export function loadWorkerEnv(overrides?: Record<string, string | undefined>): WorkerEnv {
  if (!overrides) {
    loadLocalEnvFile();
  }

  return validateEnv(
    workerEnvSchema,
    {
      ...process.env,
      ...overrides,
    },
    '@luxenlo/worker',
  );
}
