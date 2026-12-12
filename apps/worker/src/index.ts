import { loadWorkerEnv } from './config';
import { createWorkerLogger } from './logger';
import { WorkerRuntime } from './runtime';

async function bootstrap(): Promise<void> {
  const env = loadWorkerEnv();
  const logger = createWorkerLogger(env);
  const runtime = new WorkerRuntime(env, logger);

  const handleShutdown = (signal: string) => {
    void runtime.stop(signal).finally(() => {
      process.exit(0);
    });
  };

  process.once('SIGINT', () => handleShutdown('SIGINT'));
  process.once('SIGTERM', () => handleShutdown('SIGTERM'));

  await runtime.start();
}

void bootstrap().catch((error: unknown) => {
  console.error('Failed to start @luxenlo/worker:', error);
  process.exit(1);
});
