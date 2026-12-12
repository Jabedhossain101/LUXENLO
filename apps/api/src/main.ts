import 'reflect-metadata';
import { createApp } from './bootstrap';
import { loadApiEnv } from './config/env';

async function main(): Promise<void> {
  const env = loadApiEnv();
  const app = await createApp();

  await app.listen(env.API_PORT, env.API_HOST);
  const logger = app.getHttpAdapter().getInstance().log;
  logger.info(
    {
      host: env.API_HOST,
      port: env.API_PORT,
      environment: env.NODE_ENV,
      apiVersion: 'v1',
    },
    'Luxenlo API listening',
  );
}

void main().catch((error: unknown) => {
  console.error('Failed to start @luxenlo/api:', error);
  process.exit(1);
});
