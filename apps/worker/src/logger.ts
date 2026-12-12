import type { WorkerEnv } from '@luxenlo/validation';
import pino, { type Logger } from 'pino';

export function createWorkerLogger(env: WorkerEnv): Logger {
  if (env.NODE_ENV === 'development') {
    return pino({
      name: 'luxenlo-worker',
      level: env.WORKER_LOG_LEVEL,
      transport: {
        target: 'pino-pretty',
        options: {
          colorize: true,
          translateTime: 'SYS:standard',
          ignore: 'pid,hostname',
        },
      },
    });
  }

  return pino({
    name: 'luxenlo-worker',
    level: env.WORKER_LOG_LEVEL,
  });
}
