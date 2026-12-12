import type { WorkerEnv } from '@luxenlo/validation';
import type { Logger } from 'pino';
import { PLANNED_QUEUES } from './queue-registry';

export interface WorkerStatusSnapshot {
  service: 'luxenlo-worker';
  environment: WorkerEnv['NODE_ENV'];
  mode: WorkerEnv['WORKER_MODE'];
  concurrency: number;
  redisStatus: 'configured' | 'not_configured';
  databaseStatus: 'configured' | 'not_configured';
  activeProcessors: number;
  plannedQueuesCount: number;
}

export class WorkerRuntime {
  private heartbeatTimer: ReturnType<typeof setInterval> | null = null;
  private isRunning = false;

  constructor(
    private readonly env: WorkerEnv,
    private readonly logger: Logger,
  ) {}

  getStatusSnapshot(): WorkerStatusSnapshot {
    return {
      service: 'luxenlo-worker',
      environment: this.env.NODE_ENV,
      mode: this.env.WORKER_MODE,
      concurrency: this.env.WORKER_CONCURRENCY,
      redisStatus: this.env.REDIS_URL ? 'configured' : 'not_configured',
      databaseStatus: this.env.DATABASE_URL ? 'configured' : 'not_configured',
      activeProcessors: 0,
      plannedQueuesCount: PLANNED_QUEUES.length,
    };
  }

  async start(): Promise<WorkerStatusSnapshot> {
    this.isRunning = true;
    const snapshot = this.getStatusSnapshot();

    this.logger.info(
      {
        ...snapshot,
        plannedQueues: PLANNED_QUEUES.map((queue) => ({
          name: queue.name,
          implemented: queue.implemented,
          targetPhase: queue.targetPhase,
        })),
      },
      'Luxenlo worker foundation initialized (BullMQ job consumers scheduled for Phase 04+)',
    );

    if (this.env.WORKER_MODE === 'check') {
      this.logger.info('WORKER_MODE=check completed successfully; exiting cleanly');
      await this.stop('check-complete');
      return snapshot;
    }

    this.heartbeatTimer = setInterval(() => {
      if (this.isRunning) {
        this.logger.debug(
          { activeProcessors: 0, redisStatus: snapshot.redisStatus },
          'Worker foundation idle heartbeat',
        );
      }
    }, 60_000);

    return snapshot;
  }

  async stop(reason: string): Promise<void> {
    if (!this.isRunning && this.heartbeatTimer === null) {
      return;
    }

    this.isRunning = false;
    if (this.heartbeatTimer !== null) {
      clearInterval(this.heartbeatTimer);
      this.heartbeatTimer = null;
    }

    this.logger.info({ reason }, 'Luxenlo worker foundation stopped');
  }
}
