export type DependencyHealthStatus = 'up' | 'down' | 'not_configured' | 'configured';

export interface DatabaseHealthCheck {
  status: Extract<DependencyHealthStatus, 'up' | 'down' | 'not_configured'>;
  latencyMs: number | null;
  detail?: string;
}

export interface RedisHealthCheck {
  status: Extract<DependencyHealthStatus, 'up' | 'down' | 'not_configured' | 'configured'>;
  detail?: string;
}

export interface HealthCheckPayload {
  status: 'ok' | 'degraded';
  service: string;
  version: string;
  apiVersion: string;
  environment: string;
  uptimeSeconds: number;
  timestamp: string;
  checks: {
    database: DatabaseHealthCheck;
    redis: RedisHealthCheck;
  };
}
