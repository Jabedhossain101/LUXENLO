import {
  checkDatabaseConnection,
  createDatabaseClient,
  type DatabaseConnectionHandle,
} from '@luxenlo/database';
import type { DatabaseHealthCheck, HealthCheckPayload, RedisHealthCheck } from '@luxenlo/types';
import type { ApiEnv } from '@luxenlo/validation';
import {
  Inject,
  Injectable,
  type OnModuleDestroy,
  ServiceUnavailableException,
} from '@nestjs/common';
import { API_ENV } from '../../config/env';

export interface ReadinessPayload {
  ready: true;
  service: string;
  apiVersion: string;
  databaseLatencyMs: number;
  timestamp: string;
}

@Injectable()
export class HealthService implements OnModuleDestroy {
  private dbHandle: DatabaseConnectionHandle | null = null;

  constructor(@Inject(API_ENV) private readonly env: ApiEnv) {}

  async onModuleDestroy(): Promise<void> {
    if (this.dbHandle) {
      await this.dbHandle.close();
      this.dbHandle = null;
    }
  }

  private getOrCreateDbHandle(): DatabaseConnectionHandle | null {
    if (!this.env.DATABASE_URL) {
      return null;
    }

    if (!this.dbHandle) {
      this.dbHandle = createDatabaseClient({
        url: this.env.DATABASE_URL,
        ssl: this.env.DATABASE_SSL,
        maxConnections: 2,
      });
    }

    return this.dbHandle;
  }

  private async checkDatabase(): Promise<DatabaseHealthCheck> {
    const handle = this.getOrCreateDbHandle();
    if (!handle) {
      return {
        status: 'not_configured',
        latencyMs: null,
        detail: 'DATABASE_URL is not configured',
      };
    }

    const ping = await checkDatabaseConnection(handle.db, 2000);
    if (ping.ok) {
      return {
        status: 'up',
        latencyMs: ping.latencyMs,
      };
    }

    return {
      status: 'down',
      latencyMs: ping.latencyMs,
      detail: ping.error ?? 'Database ping failed',
    };
  }

  private checkRedis(): RedisHealthCheck {
    if (!this.env.REDIS_URL) {
      return {
        status: 'not_configured',
        detail: 'REDIS_URL is not configured',
      };
    }

    return {
      status: 'configured',
      detail: 'REDIS_URL configured; live Redis ping is scheduled for Phase 05+',
    };
  }

  async getLiveness(): Promise<HealthCheckPayload> {
    const database = await this.checkDatabase();
    const redis = this.checkRedis();
    const overallStatus = database.status === 'down' ? 'degraded' : 'ok';

    return {
      status: overallStatus,
      service: 'luxenlo-api',
      version: this.env.APP_VERSION,
      apiVersion: 'v1',
      environment: this.env.NODE_ENV,
      uptimeSeconds: Math.floor(process.uptime()),
      timestamp: new Date().toISOString(),
      checks: {
        database,
        redis,
      },
    };
  }

  async getReadiness(): Promise<ReadinessPayload> {
    if (!this.env.DATABASE_URL) {
      throw new ServiceUnavailableException({
        code: 'DATABASE_NOT_CONFIGURED',
        message: 'Database connection is not configured for readiness checks',
      });
    }

    const database = await this.checkDatabase();
    if (database.status !== 'up' || database.latencyMs === null) {
      throw new ServiceUnavailableException({
        code: 'DATABASE_UNAVAILABLE',
        message: database.detail ?? 'Database readiness check failed',
      });
    }

    return {
      ready: true,
      service: 'luxenlo-api',
      apiVersion: 'v1',
      databaseLatencyMs: database.latencyMs,
      timestamp: new Date().toISOString(),
    };
  }
}
