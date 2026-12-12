import { loadWorkerEnv } from '../config';
import { createWorkerLogger } from '../logger';
import { PLANNED_QUEUES } from '../queue-registry';
import { WorkerRuntime } from '../runtime';

describe('WorkerRuntime foundation', () => {
  it('validates worker environment and executes clean check mode lifecycle', async () => {
    const env = loadWorkerEnv({
      NODE_ENV: 'test',
      WORKER_LOG_LEVEL: 'silent',
      WORKER_CONCURRENCY: '4',
      WORKER_MODE: 'check',
      REDIS_URL: '',
      DATABASE_URL: '',
    });

    const logger = createWorkerLogger(env);
    const runtime = new WorkerRuntime(env, logger);

    const snapshot = await runtime.start();

    expect(snapshot.service).toBe('luxenlo-worker');
    expect(snapshot.mode).toBe('check');
    expect(snapshot.concurrency).toBe(4);
    expect(snapshot.redisStatus).toBe('not_configured');
    expect(snapshot.activeProcessors).toBe(0);
    expect(snapshot.plannedQueuesCount).toBe(PLANNED_QUEUES.length);
    expect(PLANNED_QUEUES.every((queue) => queue.implemented === false)).toBe(true);
  });
});
